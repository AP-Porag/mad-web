// app/api/chat/start/route.ts
import { NextResponse } from "next/server"
import { z } from "zod"

import { chatVerificationRequired, isChatTokenValid } from "@/lib/bot-protection"
import { createChatSession } from "@/lib/chat"
import { dispatchNotification } from "@/lib/notifications"
import { SITE } from "@/lib/site"
import { ALYSSA_FROM } from "@/lib/email"

const startSchema = z.object({
  sessionId: z.string().min(8).max(64),
  visitorId: z.string().min(4).max(64),
  page: z.string().min(1).max(512),
  referrer: z.string().max(512).optional().default("direct"),
    timezone: z.string().max(64).optional(),
  greeting: z.string().min(1).max(2000),
  message: z.string().min(1).max(2000),
  chatToken: z.string().max(256).optional(),
})

const RATE_LIMIT = 8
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
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 })
  }

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }

  const parsed = startSchema.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json(
        { ok: false, error: "validation_failed", issues: parsed.error.flatten() },
        { status: 400 },
    )
  }

  const data = parsed.data
  if (!isChatTokenValid(data.sessionId, data.chatToken)) {
    return chatVerificationRequired()
  }

  const now = new Date();
  const messages = [
    { from: "alyssa" as const, body: data.greeting, at: now },
    { from: "user" as const, body: data.message, at: now },
  ]

  // Silent geo capture from Vercel edge headers (no visitor friction).
  const country = request.headers.get("x-vercel-ip-country") ?? undefined
  const city = request.headers.get("x-vercel-ip-city") ?? undefined

  const path = data.page.startsWith("/") ? data.page : `/${data.page}`
  const pageLabel = data.page === "/" ? "the homepage" : data.page
  const partialFailures: string[] = []

  const [dbResult, notifyResult] = await Promise.allSettled([
    createChatSession({
      sessionId: data.sessionId,
      visitorId: data.visitorId,
      source: { page: data.page, referrer: data.referrer },
        geo:
            country || city || data.timezone
                ? { country, city, timezone: data.timezone }
                : undefined,
      messages,
    }),
    dispatchNotification("chatStarted", {
      title: "New chat",
      summary: `Visitor opened a chat from ${pageLabel} — Page: ${data.page}`,
      from: ALYSSA_FROM,
      details: {
        "First message": data.message,
        Referrer: data.referrer,
        ...(country ? { Country: country } : {}),
        ...(city ? { City: decodeURIComponent(city) } : {}),
      },
      link: `${SITE.url}${path}`,
    }),
  ])

  if (dbResult.status === "rejected") {
    partialFailures.push("mongodb")
    console.error("[chat/start] DB write failed:", dbResult.reason)
  }
  if (notifyResult.status === "rejected") {
    partialFailures.push("notifications")
    console.error("[chat/start] notification dispatch failed:", notifyResult.reason)
  }

  return NextResponse.json(
      { ok: true, sessionId: data.sessionId, partialFailures },
      { status: 200 },
  )
}
