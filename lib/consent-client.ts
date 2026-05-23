// lib/consent-client.ts
"use client"

import { useCallback, useEffect, useState } from "react"

import {
    CONSENT_COOKIE_NAME,
    CONSENT_STORAGE_KEY,
    DEFAULT_CONSENT_STATE,
    parseConsentValue,
    serializeConsentValue,
    type ConsentState,
} from "@/lib/consent-shared"

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365

type ConsentHook = {
    readonly accepted: boolean
    readonly declined: boolean
    readonly decision: ConsentState
    readonly accept: () => void
    readonly decline: () => void
    readonly reset: () => void
}

function readStorage(): ConsentState {
    if (typeof window === "undefined") return DEFAULT_CONSENT_STATE
    try {
        return parseConsentValue(
            window.localStorage.getItem(CONSENT_STORAGE_KEY) ?? undefined,
        )
    } catch {
        return DEFAULT_CONSENT_STATE
    }
}

function writeCookie(state: ConsentState): void {
    if (typeof document === "undefined") return
    const value = encodeURIComponent(serializeConsentValue(state))
    document.cookie = `${CONSENT_COOKIE_NAME}=${value}; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax`
}

function clearCookie(): void {
    if (typeof document === "undefined") return
    document.cookie = `${CONSENT_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`
}

function writeStorage(state: ConsentState): void {
    if (typeof window === "undefined") return
    try {
        window.localStorage.setItem(
            CONSENT_STORAGE_KEY,
            serializeConsentValue(state),
        )
        window.dispatchEvent(
            new CustomEvent<ConsentState>("madbrain:consent-change", {
                detail: state,
            }),
        )
    } catch {
        // storage unavailable — silently skip
    }
}

export function useConsent(): ConsentHook {
    const [state, setState] = useState<ConsentState>(DEFAULT_CONSENT_STATE)

    useEffect(() => {
        setState(readStorage())
        const handler = (event: Event) => {
            const detail = (event as CustomEvent<ConsentState>).detail
            if (detail) setState(detail)
        }
        window.addEventListener("madbrain:consent-change", handler)
        return () =>
            window.removeEventListener("madbrain:consent-change", handler)
    }, [])

    const accept = useCallback(() => {
        const next: ConsentState = {
            analytics: true,
            decided: true,
            decidedAt: new Date().toISOString(),
        }
        writeStorage(next)
        writeCookie(next)
        setState(next)
    }, [])

    const decline = useCallback(() => {
        const next: ConsentState = {
            analytics: false,
            decided: true,
            decidedAt: new Date().toISOString(),
        }
        writeStorage(next)
        writeCookie(next)
        setState(next)
    }, [])

    const reset = useCallback(() => {
        writeStorage(DEFAULT_CONSENT_STATE)
        clearCookie()
        setState(DEFAULT_CONSENT_STATE)
    }, [])

    return {
        accepted: state.decided && state.analytics,
        declined: state.decided && !state.analytics,
        decision: state,
        accept,
        decline,
        reset,
    }
}

export function hasClientAnalyticsConsent(): boolean {
    const state = readStorage()
    return state.decided && state.analytics
}
