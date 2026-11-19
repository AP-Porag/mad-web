// app/api/chat/message/route.ts
import { NextResponse } from "next/server"
import { z } from "zod"

import { chatVerificationRequired, isChatTokenValid } from "@/lib/bot-protection"
import { addMessage } from "@/lib/chat"

const messageSchema = z.object({
  sessionId: z.string().min(8).max(64),
  from: z.enum(["user", "alyssa"]),
  body: z.string().min(1).max(2000),
  chatToken: z.string().max(256).optional(),
})

const RATE_LIMIT = 30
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

  const parsed = messageSchema.safeParse(raw)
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

  const partialFailures: string[] = []

  const [dbResult] = await Promise.allSettled([
    addMessage(data.sessionId, {
      from: data.from,
      body: data.body,
      at: new Date(),
    }),
  ])

  if (dbResult.status === "rejected") {
    partialFailures.push("mongodb")
    console.error("[chat/message] DB write failed:", dbResult.reason)
  }

  return NextResponse.json({ ok: true, partialFailures }, { status: 200 })
}
