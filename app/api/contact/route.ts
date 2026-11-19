// app/api/contact/route.ts
import { NextResponse } from "next/server"
import { z } from "zod"

import { botBlockedResponse, runBotChecks } from "@/lib/bot-protection"
import { BOT_ACTIONS, botFieldsSchema } from "@/lib/bot-protection-shared"
import { getContactSubmissionsCollection, isDbConfigured } from "@/lib/mongodb"
import { dispatchNotification } from "@/lib/notifications"

const BUDGET_OPTIONS = [
  "Under $1,500",
  "$1,500–$5,000",
  "$5,000–$15,000",
  "$15,000+",
  "Not sure yet",
] as const

const TIMELINE_OPTIONS = [
  "ASAP",
  "Within 1 month",
  "1-3 months",
  "Just exploring",
] as const

const contactSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().min(1).email(),
  company: z.string().max(160).optional().or(z.literal("")),
  description: z.string().min(30).max(1000),
  budget: z.enum(BUDGET_OPTIONS),
  timeline: z.enum(TIMELINE_OPTIONS),
}).merge(botFieldsSchema)

const RATE_LIMIT = 5
const WINDOW_MS = 60_000
const hits = new Map<string, number[]>()

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0]!.trim()
  return request.headers.get("x-real-ip") ?? "unknown"
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  return false
}

export async function POST(request: Request): Promise<NextResponse> {
  const ip = getClientIp(request)

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429 },
    )
  }

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation_failed", issues: parsed.error.flatten() },
      { status: 400 },
    )
  }

  const bot = await runBotChecks(parsed.data, { ip, action: BOT_ACTIONS.contact })
  if (!bot.ok) {
    // Honeypot: pretend success, store nothing, notify no one.
    if (bot.silent) return NextResponse.json({ ok: true, partialFailures: [] }, { status: 200 })
    return botBlockedResponse(bot)
  }

  const data = parsed.data
  const company = data.company?.trim() || undefined
  const submission = {
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    company,
    message: data.description.trim(),
    budget: data.budget,
    timeline: data.timeline,
    source: "contact_form" as const,
    status: "new" as const,
    ip,
    createdAt: new Date(),
  }

  // Dev visibility regardless of integration state.
  if (!isDbConfigured()) {
    console.log("[contact] new submission (DB not configured):", {
      email: submission.email,
      budget: submission.budget,
      timeline: submission.timeline,
    })
  }

  const partialFailures: string[] = []

  const [dbResult, notifyResult] = await Promise.allSettled([
    (async () => {
      const collection = await getContactSubmissionsCollection()
      if (collection) await collection.insertOne(submission)
    })(),
    dispatchNotification("contactForm", {
      title: "New contact form submission",
      summary: `${submission.name} (${submission.email}) wants to talk.`,
      details: {
        Name: submission.name,
        Email: submission.email,
        ...(company ? { Company: company } : {}),
        Budget: submission.budget,
        Timeline: submission.timeline,
        Description: submission.message,
      },
    }),
  ])

  if (dbResult.status === "rejected") {
    partialFailures.push("mongodb")
    console.error("[contact] DB write failed:", dbResult.reason)
  }
  if (notifyResult.status === "rejected") {
    partialFailures.push("notifications")
    console.error("[contact] notification dispatch failed:", notifyResult.reason)
  }

  // The user always sees success for a valid submission.
  return NextResponse.json({ ok: true, partialFailures }, { status: 200 })
}
