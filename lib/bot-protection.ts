// lib/bot-protection.ts
// Server-only. Honeypot + minimum submit time + Cloudflare Turnstile verification.
//
// Graceful degradation:
// - TURNSTILE_SECRET_KEY or NEXT_PUBLIC_TURNSTILE_SITE_KEY unset → Turnstile is skipped,
//   honeypot + timing checks still run. Nothing breaks.
// - Cloudflare siteverify unreachable / 5xx / timeout → fail-open (logged). Rate limits,
//   honeypot and timing still apply, and real leads are never lost to an outage.
import { createHmac, timingSafeEqual } from "node:crypto"

import { NextResponse } from "next/server"

import {
  MIN_SUBMIT_MS,
  TURNSTILE_SITE_KEY,
  type BotAction,
  type BotFailureReason,
  type BotFields,
} from "@/lib/bot-protection-shared"
import { isConfigured } from "@/lib/env"

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"
const VERIFY_TIMEOUT_MS = 5_000
const CHAT_TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000 // matches the chat's 30-day local session

export type BotCheckResult =
  | { ok: true }
  | { ok: false; reason: BotFailureReason; silent: boolean; message: string }

type SiteverifyResponse = {
  success: boolean
  "error-codes"?: string[]
  action?: string
  hostname?: string
  challenge_ts?: string
}

type VerifyOutcome = { ok: true } | { ok: false; unreachable: boolean; codes: string[] }

const MESSAGES: { [K in BotFailureReason]: string } = {
  honeypot: "",
  too_fast: "That was quick. Please wait a moment and try again.",
  turnstile_missing: "Please complete the verification check and try again.",
  turnstile_failed: "We couldn't verify your browser. Refresh the page and try again.",
}

let warnedUnconfigured = false

function getSecret(): string | undefined {
  const secret = process.env.TURNSTILE_SECRET_KEY
  return secret && secret.trim().length > 0 ? secret.trim() : undefined
}

export function isTurnstileConfigured(): boolean {
  return isConfigured(process.env.TURNSTILE_SECRET_KEY, TURNSTILE_SITE_KEY)
}

export async function verifyTurnstileToken(
  token: string,
  ip: string,
  expectedAction: BotAction,
): Promise<VerifyOutcome> {
  const secret = getSecret()
  if (!secret) return { ok: true }

  const body = new URLSearchParams({ secret, response: token })
  if (ip && ip !== "unknown") body.set("remoteip", ip)

  let data: SiteverifyResponse
  try {
    const res = await fetch(SITEVERIFY_URL, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS),
      cache: "no-store",
    })
    if (!res.ok) {
      console.warn(`[bot-protection] siteverify HTTP ${res.status}, failing open`)
      return { ok: false, unreachable: true, codes: [`http_${res.status}`] }
    }
    data = (await res.json()) as SiteverifyResponse
  } catch (error) {
    console.warn(
      "[bot-protection] siteverify unreachable, failing open:",
      error instanceof Error ? error.message : error,
    )
    return { ok: false, unreachable: true, codes: ["network_error"] }
  }

  if (!data.success) {
    const codes = data["error-codes"] ?? []
    // Our own misconfiguration (wrong/missing secret) must not block real visitors.
    // Fail open like an outage, but log loudly so it shows up in Vercel logs.
    if (codes.some((code) => code === "invalid-input-secret" || code === "missing-input-secret")) {
      console.error(
        `[bot-protection] TURNSTILE_SECRET_KEY is invalid (${codes.join(", ")}). ` +
          "Check it belongs to the same Cloudflare widget as NEXT_PUBLIC_TURNSTILE_SITE_KEY. Failing open.",
      )
      return { ok: false, unreachable: true, codes }
    }
    return { ok: false, unreachable: false, codes }
  }

  // Test sitekeys return no action — only enforce when Cloudflare reports one.
  if (data.action && data.action !== expectedAction) {
    return { ok: false, unreachable: false, codes: ["action_mismatch"] }
  }

  return { ok: true }
}

function fail(reason: BotFailureReason, silent: boolean): BotCheckResult {
  return { ok: false, reason, silent, message: MESSAGES[reason] }
}

/**
 * Runs all three layers in order, cheapest first:
 * 1. Honeypot — filled = bot. Silent: caller fakes success so the bot learns nothing.
 * 2. Minimum submit time — faster than a human can type = bot. Visible retry message.
 * 3. Cloudflare Turnstile — only when both keys are configured.
 */
export async function runBotChecks(
  fields: BotFields,
  options: { ip: string; action: BotAction },
): Promise<BotCheckResult> {
  const { ip, action } = options

  if (fields.website && fields.website.trim().length > 0) {
    console.warn(`[bot-protection] ${action}: honeypot filled, ip=${ip}`)
    return fail("honeypot", true)
  }

  const elapsedMs = fields.elapsedMs ?? 0
  if (elapsedMs < MIN_SUBMIT_MS[action]) {
    console.warn(`[bot-protection] ${action}: submitted in ${elapsedMs}ms, ip=${ip}`)
    return fail("too_fast", false)
  }

  if (!isTurnstileConfigured()) {
    if (!warnedUnconfigured) {
      warnedUnconfigured = true
      console.warn("[bot-protection] Turnstile not configured, skipping challenge verification")
    }
    return { ok: true }
  }

  const token = fields.turnstileToken?.trim()
  if (!token) {
    console.warn(`[bot-protection] ${action}: missing Turnstile token, ip=${ip}`)
    return fail("turnstile_missing", false)
  }

  const outcome = await verifyTurnstileToken(token, ip, action)
  if (outcome.ok) return { ok: true }
  if (outcome.unreachable) return { ok: true }

  console.warn(`[bot-protection] ${action}: Turnstile rejected (${outcome.codes.join(", ")}), ip=${ip}`)
  return fail("turnstile_failed", false)
}

/** Standard JSON body for a visible (non-silent) rejection. Shape matches { ok, error, message }. */
export function botBlockedResponse(result: Extract<BotCheckResult, { ok: false }>): NextResponse {
  return NextResponse.json(
    { ok: false, error: result.reason, message: result.message },
    { status: 403, headers: { "Cache-Control": "no-store" } },
  )
}

// ---------------------------------------------------------------------------
// Chat session tokens
// Chat sends many requests per conversation, but a Turnstile token is single-use.
// So the chat verifies ONCE via /api/chat/verify and gets a signed session token
// (HMAC of sessionId + issue time, keyed with TURNSTILE_SECRET_KEY). Every later
// chat request carries it.
// ---------------------------------------------------------------------------

function signPayload(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(`chat:${payload}`).digest("base64url")
}

export function signChatToken(sessionId: string): string {
  const secret = getSecret()
  if (!secret || !isTurnstileConfigured()) return "unsigned"
  const issued = Date.now().toString(36)
  return `${issued}.${signPayload(`${sessionId}.${issued}`, secret)}`
}

export function isChatTokenValid(sessionId: string, token: string | undefined): boolean {
  if (!isTurnstileConfigured()) return true
  const secret = getSecret()
  if (!secret || !token) return false

  const [issued, signature] = token.split(".")
  if (!issued || !signature) return false

  const issuedAt = Number.parseInt(issued, 36)
  if (!Number.isFinite(issuedAt) || Date.now() - issuedAt > CHAT_TOKEN_TTL_MS) return false

  const expected = Buffer.from(signPayload(`${sessionId}.${issued}`, secret))
  const received = Buffer.from(signature)
  if (expected.length !== received.length) return false
  return timingSafeEqual(expected, received)
}

export function chatVerificationRequired(): NextResponse {
  return NextResponse.json(
    { ok: false, error: "verification_required" },
    { status: 401, headers: { "Cache-Control": "no-store" } },
  )
}
