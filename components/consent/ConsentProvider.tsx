'use client'

import { useCallback, useEffect, useMemo, useState, useContext, type ReactNode } from 'react'

import {
    ConsentContext,
    DEFAULT_CONSENT_STATE,
    readConsentFromStorage,
    resetConsent as clearStored,
    writeConsentToStorage,
    type ConsentPreferences,
    type ConsentState,
} from '@/lib/consent'

type ConsentProviderProps = {
    children: ReactNode
}

export function ConsentProvider({ children }: ConsentProviderProps) {
    const [state, setState] = useState<ConsentState>(DEFAULT_CONSENT_STATE)

    useEffect(() => {
        const stored = readConsentFromStorage()
        if (stored) {
            setState(stored)
        } else {
            setState((prev) => ({ ...prev, hydrated: true }))
        }
    }, [])

    const persist = useCallback((next: ConsentState) => {
        writeConsentToStorage(next)
        setState(next)
    }, [])

    const acceptAll = useCallback(() => {
        persist({
            analytics: true,
            marketing: true,
            decided: true,
            decidedAt: new Date().toISOString(),
            version: 1,
            hydrated: true,
        })
    }, [persist])

    const declineAll = useCallback(() => {
        persist({
            analytics: false,
            marketing: false,
            decided: true,
            decidedAt: new Date().toISOString(),
            version: 1,
            hydrated: true,
        })
    }, [persist])

    const save = useCallback(
        (prefs: ConsentPreferences) => {
            persist({
                analytics: Boolean(prefs.analytics),
                marketing: Boolean(prefs.marketing),
                decided: true,
                decidedAt: new Date().toISOString(),
                version: 1,
                hydrated: true,
            })
        },
        [persist]
    )

    const reset = useCallback(() => {
        clearStored()
        setState({ ...DEFAULT_CONSENT_STATE, hydrated: true })
    }, [])

    const value = useMemo(
        () => ({
            state,
            accepted: state.analytics,
            acceptAll,
            declineAll,
            save,
            reset
        }),
        [state, acceptAll, declineAll, save, reset]
    )

    return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
}

export function useConsent() {
    const context = useContext(ConsentContext)
    if (!context) {
        throw new Error("useConsent must be used within a ConsentProvider")
    }
    return context
}
