// app/api/testimonial/route.ts
import { NextResponse } from "next/server"

import { z } from "zod"

import { botBlockedResponse, runBotChecks } from "@/lib/bot-protection"
import { BOT_ACTIONS, botFieldsSchema } from "@/lib/bot-protection-shared"
import { dispatchNotification } from "@/lib/notifications"
import {
  getTestimonialsCollection,
  type Testimonial,
} from "@/lib/mongodb"
import { SITE } from "@/lib/site"

export const runtime = "nodejs"

const testimonialSchema = z.object({
  firstName: z.string().min(1).max(50),
  lastInitial: z.string().max(5).optional().or(z.literal("")),
  fullName: z.string().max(120).optional().or(z.literal("")),
  role: z.string().max(80).optional().or(z.literal("")),
  company: z.string().max(80).optional().or(z.literal("")),
  industry: z.string().max(60).optional().or(z.literal("")),
  country: z.string().max(60).optional().or(z.literal("")),
  projectType: z.string().max(60).optional().or(z.literal("")),
  testimonial: z.string().min(30).max(500),
  rating: z.number().int().min(1).max(5).optional(),
  attribution: z.enum(["initial", "full", "anonymous"]),
  useLogo: z.boolean().optional(),
  logoDataUrl: z.string().max(2_000_000).optional(),
  email: z.string().email(),
  consent: z.literal(true),
}).merge(botFieldsSchema)

const RATE_STORE = new Map<string, { count: number; reset: number }>()

function rateLimited(ip: string, limit = 5, windowMs = 60_000): boolean {
  const now = Date.now()
  const entry = RATE_STORE.get(ip)
  if (!entry || now > entry.reset) {
    RATE_STORE.set(ip, { count: 1, reset: now + windowMs })
    return false
  }
  if (entry.count >= limit) return true
  entry.count += 1
  return false
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0].trim()
  return request.headers.get("x-real-ip") ?? "unknown"
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export async function POST(request: Request): Promise<NextResponse> {
  const ip = clientIp(request)
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429 }
    )
  }

  let json: unknown
  try {
    json = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }

  const parsed = testimonialSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation_failed", issues: parsed.error.flatten() },
      { status: 400 }
    )
  }

  const bot = await runBotChecks(parsed.data, { ip, action: BOT_ACTIONS.testimonial })
  if (!bot.ok) {
    // Honeypot: pretend success, store nothing.
    if (bot.silent) return NextResponse.json({ ok: true, partialFailures: [] }, { status: 200 })
    return botBlockedResponse(bot)
  }

  const data = parsed.data
  const now = new Date()

  const context: string[] = ["general"]
  if (data.projectType) context.push(`service:${data.projectType}`)
  if (data.industry) context.push(`industry:${slugify(data.industry)}`)

  // Logo handling: on a serverless deploy we cannot write to /public at runtime.
  // We store the submitted data URL so a reviewer can save it to
  // /public/images/testimonials/[id].webp and set logoUrl to that path on approval.
  const logoUrl =
    data.attribution !== "anonymous" && data.useLogo && data.logoDataUrl
      ? data.logoDataUrl
      : undefined

  const doc: Omit<Testimonial, "_id"> = {
    firstName: data.firstName,
    lastInitial: data.lastInitial || '',
    fullName: data.fullName || '',
    role: data.role || undefined,
    company: data.company || undefined,
    industry: data.industry || '',
    country: data.country || '',
    projectType: data.projectType || '',
    content: data.testimonial,
    rating: data.rating ?? 5,
    logoUrl,
    attribution: data.attribution,
    email: data.email,
    consentToPublish: true,
    showName: data.attribution !== "anonymous",
    showCompany: data.attribution !== "anonymous",
    status: "pending",
    context,
    publishedAt: undefined,
    createdAt: now,
    updatedAt: now,
    reviewedBy: undefined,
  }

  const partialFailures: string[] = []

  const collection = await getTestimonialsCollection();
  const results = await Promise.allSettled([
    collection.insertOne(doc as Testimonial),
    dispatchNotification("testimonial", {
      title: "New testimonial submitted",
      summary: `${data.firstName} shared a testimonial. Pending review.`,
      details: {
        From: [data.firstName, data.lastInitial].filter(Boolean).join(" "),
        Company: data.company || "—",
        Project: data.projectType || "—",
        Rating: data.rating ? `${data.rating}/5` : "—",
        Email: data.email,
      },
      link: `${SITE.url}/share-your-experience`,
    }),
  ])

  if (results[0].status === "rejected") {
    partialFailures.push("db_write")
    console.warn("[testimonial] db write failed:", results[0].reason)
  }
  if (results[1].status === "rejected") {
    partialFailures.push("notification")
    console.warn("[testimonial] notification failed:", results[1].reason)
  }

  return NextResponse.json({ ok: true, partialFailures }, { status: 200 })
}
