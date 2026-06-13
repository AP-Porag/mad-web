// components/analytics/GoogleAnalytics.tsx

"use client"

import type React from "react"
import Script from "next/script"

import { useConsent } from "@/components/consent/ConsentProvider"

const GA_ID = process.env.NEXT_PUBLIC_GA_ID  // ← Fixed typo: NEXI → NEXT

export function GoogleAnalytics(): React.JSX.Element | null {
    const { accepted } = useConsent()  // ✅ Now works because you added 'accepted' to context

    // Graceful degradation: no env var → no script, no errors.
    if (!GA_ID || GA_ID.trim().length === 0) return null

    // Consent gate: nothing loads until the user accepts analytics cookies.
    if (!accepted) return null

    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
                strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GA_ID}', { anonymize_ip: true });
                `}
            </Script>
        </>
    )
}
