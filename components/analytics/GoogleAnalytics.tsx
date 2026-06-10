// /components/analytics/GoogleAnalytics.tsx
'use client'

import Script from 'next/script'

import { useConsent } from '@/lib/consent'

/**
 * Loads Google Analytics 4 only when:
 *   1. NEXT_PUBLIC_GA_ID is configured, AND
 *   2. The user has actively granted analytics consent.
 *
 * Gracefully renders nothing if either condition is false. When the user
 * grants consent later in the session, this component re-renders and
 * injects the gtag script without a page refresh.
 */
export function GoogleAnalytics() {
    const { state } = useConsent()
    const gaId = process.env.NEXT_PUBLIC_GA_ID

    if (!gaId) return null
    if (!state.hydrated) return null
    if (!state.decided || !state.analytics) return null

    return (
        <>
            <Script
                id="ga-script"
                strategy="afterInteractive"
                src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            />
            <Script id="ga-init" strategy="afterInteractive">
                {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', {
            anonymize_ip: true,
            send_page_view: true
          });
        `}
            </Script>
        </>
    )
}