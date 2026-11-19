// app/api/chat/verify/route.ts
// One-time human check per chat session (honeypot + minimum time + Turnstile).
// Returns a signed chatToken that /api/chat/start, /message, /reply and /summary require.
import { NextResponse } from "next/server"
import { z } from "zod"

import { botBlockedResponse, runBotChecks, signChatToken } from "@/lib/bot-protection"
import { BOT_ACTIONS, botFieldsSchema } from "@/lib/bot-protection-shared"
import { createRateLimiter, getClientIp } from "@/lib/booking/rate-limit"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const verifySchema = z
  .object({
    sessionId: z.string().min(8).max(64),
  })
  .merge(botFieldsSchema)

const isLimited = createRateLimiter(10, 60_000)

export async function POST(request: Request): Promise<NextResponse> {
  const ip = getClientIp(request)
  if (isLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 })
  }

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }

  const parsed = verifySchema.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation_failed" }, { status: 400 })
  }

  const bot = await runBotChecks(parsed.data, { ip, action: BOT_ACTIONS.chat })
  if (!bot.ok) {
    // Honeypot: hand back a token that will never validate (when Turnstile is configured).
    if (bot.silent) return NextResponse.json({ ok: true, chatToken: "unsigned" }, { status: 200 })
    return botBlockedResponse(bot)
  }

  return NextResponse.json(
    { ok: true, chatToken: signChatToken(parsed.data.sessionId) },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  )
}
