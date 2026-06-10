// components/analytics/VercelAnalytics.tsx

"use client"

import type React from "react"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"

// Vercel Analytics is cookieless and GDPR-safe — no consent gate required.
// Both components no-op silently when the site isn't deployed on Vercel.
export function VercelAnalytics(): React.JSX.Element {
    return (
        <>
            <Analytics />
            <SpeedInsights />
        </>
    )
}