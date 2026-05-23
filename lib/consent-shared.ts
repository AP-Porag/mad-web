// lib/consent-shared.ts
// Server-safe AND client-safe. Pure constants, types, and parsers only.
// No "use client", no "next/headers", no DOM APIs.

export const CONSENT_COOKIE_NAME = "madbrain_consent"
export const CONSENT_STORAGE_KEY = "madbrain_consent"

export type ConsentState = {
    readonly analytics: boolean
    readonly decided: boolean
    readonly decidedAt: string | null
}

export const DEFAULT_CONSENT_STATE: ConsentState = {
    analytics: false,
    decided: false,
    decidedAt: null,
}

export function parseConsentValue(raw: string | undefined): ConsentState {
    if (!raw) return DEFAULT_CONSENT_STATE
    try {
        const parsed = JSON.parse(raw) as Partial<ConsentState>
        return {
            analytics: Boolean(parsed.analytics),
            decided: Boolean(parsed.decided),
            decidedAt:
                typeof parsed.decidedAt === "string" ? parsed.decidedAt : null,
        }
    } catch {
        return DEFAULT_CONSENT_STATE
    }
}

export function serializeConsentValue(state: ConsentState): string {
    return JSON.stringify(state)
}
