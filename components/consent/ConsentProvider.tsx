// components/consent/ConsentProvider.tsx
"use client"

import { createContext, useContext, useMemo } from "react"

import { useConsent } from "@/lib/consent-client"
import type { ConsentState } from "@/lib/consent"

type ConsentContextValue = {
    readonly accepted: boolean
    readonly declined: boolean
    readonly decision: ConsentState
    readonly accept: () => void
    readonly decline: () => void
    readonly reset: () => void
}

const ConsentContext = createContext<ConsentContextValue | null>(null)

type ConsentProviderProps = {
    readonly children: React.ReactNode
}

export function ConsentProvider({
                                    children,
                                }: ConsentProviderProps): React.ReactElement {
    const consent = useConsent()
    const value = useMemo<ConsentContextValue>(
        () => ({
            accepted: consent.accepted,
            declined: consent.declined,
            decision: consent.decision,
            accept: consent.accept,
            decline: consent.decline,
            reset: consent.reset,
        }),
        [consent],
    )

    return (
        <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
    )
}

export function useConsentContext(): ConsentContextValue {
    const ctx = useContext(ConsentContext)
    if (!ctx) {
        throw new Error("useConsentContext must be used inside ConsentProvider")
    }
    return ctx
}
