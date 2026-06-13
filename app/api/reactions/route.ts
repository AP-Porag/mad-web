// app/api/reactions/route.ts
import { NextResponse } from "next/server"
import { z } from "zod"

import { getReactionsCollection } from "@/lib/mongodb"

const payloadSchema = z.object({
  sessionId: z.string().min(8).max(128),
  pageType: z.enum(["blog", "tool"]),
  slug: z
    .string()
    .min(1)
    .max(200)
    .regex(/^[a-z0-9-]+$/),
  reaction: z.enum(["helpful", "confused", "unhelpful"]),
  feedback: z.string().max(1000).optional(),
})

// In-memory IP rate limiter: 10 requests per minute per IP.
const RATE_LIMIT = 10
const RATE_WINDOW_MS = 60_000
const hits = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  if (timestamps.length >= RATE_LIMIT) {
    hits.set(ip, timestamps)
    return true
  }
  timestamps.push(now)
  hits.set(ip, timestamps)
  return false
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown"
  return request.headers.get("x-real-ip") ?? "unknown"
}

export async function POST(request: Request): Promise<NextResponse> {
  const ip = getClientIp(request)
  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 })
  }

  let parsed: z.infer<typeof payloadSchema>
  try {
    const json = (await request.json()) as unknown
    parsed = payloadSchema.parse(json)
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_input" }, { status: 400 })
  }

  const partialFailures: string[] = []

  try {
    const collection = await getReactionsCollection()

    if (parsed.feedback) {
      // Follow-up text: attach to the existing reaction for this session + page.
      await collection.updateOne(
        { sessionId: parsed.sessionId, pageType: parsed.pageType, slug: parsed.slug },
        {
          $set: { feedback: parsed.feedback, updatedAt: new Date() },
          $setOnInsert: {
            sessionId: parsed.sessionId,
            pageType: parsed.pageType,
            slug: parsed.slug,
            reaction: parsed.reaction,
            createdAt: new Date(),
          },
        },
        { upsert: true },
      )
    } else {
      // One reaction per session per page: upsert keeps it idempotent.
      await collection.updateOne(
        { sessionId: parsed.sessionId, pageType: parsed.pageType, slug: parsed.slug },
        {
          $setOnInsert: {
            sessionId: parsed.sessionId,
            pageType: parsed.pageType,
            slug: parsed.slug,
            reaction: parsed.reaction,
            createdAt: new Date(),
          },
        },
        { upsert: true },
      )
    }
  } catch (error) {
    partialFailures.push("mongodb")
    console.error("[reactions] mongodb write failed", error)
  }

  return NextResponse.json(
    { ok: true, ...(partialFailures.length > 0 ? { partialFailures } : {}) },
    { status: 200 },
  )
}
