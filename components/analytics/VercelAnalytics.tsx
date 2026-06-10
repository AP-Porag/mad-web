// /components/analytics/VercelAnalytics.tsx
'use client'

import { Analytics } from '@vercel/analytics/react'

import { useConsent } from '@/lib/consent'

/**
 * Vercel Analytics, gated behind explicit user consent. Renders nothing
 * until the user accepts analytics cookies.
 */
export function VercelAnalytics() {
    const { state } = useConsent()

    if (!state.hydrated) return null
    if (!state.decided || !state.analytics) return null

    return <Analytics />
}