// lib/bot-protection-shared.ts
// Server-safe AND client-safe. Pure constants, types, schemas, and parsers only.
// No "use client", no "node:crypto", no DOM APIs.

import { z } from "zod"

/** Public Turnstile site key. Empty string = Turnstile disabled (graceful degradation). */
export const TURNSTILE_SITE_KEY: string = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? ""

export const TURNSTILE_SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"

/** Honeypot input name. Matches the field the booking form already used. */
export const HONEYPOT_FIELD = "website"

/** Turnstile action names — max 32 chars, [a-z0-9_-]. Server checks the token was issued for the same action. */
export const BOT_ACTIONS = {
    contact: "contact",
    newsletter: "newsletter",
    testimonial: "testimonial",
    estimate: "estimate",
    booking: "booking",
    hosting: "hosting_select",
    chat: "chat",
} as const

export type BotAction = (typeof BOT_ACTIONS)[keyof typeof BOT_ACTIONS]

/** Minimum time (ms) between the form mounting and the submit request. Humans are never faster than this. */
export const MIN_SUBMIT_MS: { [K in BotAction]: number } = {
    contact: 3000,
    newsletter: 1500,
    testimonial: 4000,
    estimate: 3000,
    booking: 3000,
    hosting_select: 2000,
    chat: 1500,
}

/** Fields every protected form sends alongside its own payload. */
export const botFieldsSchema = z.object({
    website: z.string().max(200).optional(),
    elapsedMs: z.number().int().nonnegative().max(10_000_000_000).optional(),
    turnstileToken: z.string().max(2048).optional(),
})

export type BotFields = z.infer<typeof botFieldsSchema>

export const BOT_FAILURE_REASONS = ["honeypot", "too_fast", "turnstile_missing", "turnstile_failed"] as const

export type BotFailureReason = (typeof BOT_FAILURE_REASONS)[number]

/** Reads a bot-check rejection from an API JSON body. Returns the user-facing message, or null if it wasn't one. */
export function getBotErrorMessage(data: unknown): string | null {
    if (typeof data !== "object" || data === null) return null
    const record = data as { error?: unknown; message?: unknown }
    if (typeof record.error !== "string") return null
    if (!(BOT_FAILURE_REASONS as readonly string[]).includes(record.error)) return null
    return typeof record.message === "string" ? record.message : null
}
