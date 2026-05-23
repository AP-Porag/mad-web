// lib/consent.ts
// Server-only helpers. Safe to import from Server Components only.
import { cookies } from "next/headers"

import {
    CONSENT_COOKIE_NAME,
    DEFAULT_CONSENT_STATE,
    parseConsentValue,
    type ConsentState,
} from "@/lib/consent-shared"

// Re-export shared symbols so existing server-side imports of
// "@/lib/consent" keep working without changes.
export {
    CONSENT_COOKIE_NAME,
    CONSENT_STORAGE_KEY,
    DEFAULT_CONSENT_STATE,
    parseConsentValue,
    serializeConsentValue,
    type ConsentState,
} from "@/lib/consent-shared"

export async function getServerConsent(): Promise<ConsentState> {
    try {
        const store = await cookies()
        const raw = store.get(CONSENT_COOKIE_NAME)?.value
        return parseConsentValue(raw)
    } catch {
        return DEFAULT_CONSENT_STATE
    }
}

export async function hasAnalyticsConsent(): Promise<boolean> {
    const state = await getServerConsent()
    return state.decided && state.analytics
}
