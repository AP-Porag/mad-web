// components/tools/AdSlot.tsx
"use client"

import Image from "next/image"
import { usePathname } from "next/navigation"
import Script from "next/script"
import { useEffect, useRef } from "react"

import { useConsent } from "@/lib/consent"
import { isConfigured } from "@/lib/env"
import { cn } from "@/lib/utils"

type AdSize = "leaderboard" | "rectangle" | "skyscraper" | "mobile-banner"
type AdPosition = "top" | "in-content" | "sidebar" | "footer"

type AdSlotProps = {
    size: AdSize
    position: AdPosition
    slotId?: string
    className?: string
}

type SizeConfig = {
    desktop: { w: number; h: number; placeholder: string }
    mobile: { w: number; h: number; placeholder: string }
    desktopOnly?: boolean
}

// Placeholder WebP files live at /public/images/ads/ at exact AdSense unit sizes.
const SIZE_MAP: Record<AdSize, SizeConfig> = {
    leaderboard: {
        desktop: { w: 728, h: 90, placeholder: "/images/ads/placeholder-728x90.webp" },
        mobile: { w: 320, h: 100, placeholder: "/images/ads/placeholder-320x100.webp" },
    },
    rectangle: {
        desktop: { w: 336, h: 280, placeholder: "/images/ads/placeholder-336x280.webp" },
        mobile: { w: 300, h: 250, placeholder: "/images/ads/placeholder-300x250.webp" },
    },
    skyscraper: {
        desktop: { w: 300, h: 600, placeholder: "/images/ads/placeholder-300x600.webp" },
        mobile: { w: 300, h: 600, placeholder: "/images/ads/placeholder-300x600.webp" },
        desktopOnly: true,
    },
    "mobile-banner": {
        desktop: { w: 320, h: 50, placeholder: "/images/ads/placeholder-320x50.webp" },
        mobile: { w: 320, h: 50, placeholder: "/images/ads/placeholder-320x50.webp" },
    },
}

const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID

declare global {
    interface Window {
        adsbygoogle?: unknown[]
    }
}

export function AdSlot({ size, position, slotId, className }: AdSlotProps): React.JSX.Element | null {
    const pathname = usePathname()
    const { decision } = useConsent()
    const insRef = useRef<HTMLModElement | null>(null)
    const pushed = useRef(false)

    const config = SIZE_MAP[size]
    const onToolsPath = pathname?.startsWith("/tools/") ?? false
    const adsenseReady = isConfigured(ADSENSE_CLIENT) && onToolsPath
    const showRealAd = adsenseReady && slotId !== undefined && decision === "accepted"

    useEffect(() => {
        if (!showRealAd || pushed.current || !insRef.current) return
        try {
            ; (window.adsbygoogle = window.adsbygoogle ?? []).push({})
            pushed.current = true
        } catch {
            // Ad push failed silently; layout space is already reserved.
        }
    }, [showRealAd])

    // AdSlot renders nothing on non-tool paths.
    if (!onToolsPath) return null

    const reserve = {
        width: `${config.desktop.w}px`,
        height: `${config.desktop.h}px`,
        maxWidth: "100%",
    }

    return (
        <div
            className={cn(
                "mx-auto flex w-full flex-col items-center",
                config.desktopOnly && "hidden lg:flex",
                className,
            )}
        >
            <span className="mb-1 text-xs uppercase tracking-wider text-muted-foreground">Ad</span>
            <div
                className="relative flex items-center justify-center overflow-hidden rounded-lg border border-border bg-muted/40"
                style={reserve}
            >
                {showRealAd ? (
                    <>
                        <Script
                            id="adsbygoogle-init"
                            strategy="afterInteractive"
                            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
                            crossOrigin="anonymous"
                        />
                        <ins
                            ref={insRef}
                            className="adsbygoogle block"
                            style={{ display: "block", width: reserve.width, height: reserve.height }}
                            data-ad-client={ADSENSE_CLIENT}
                            data-ad-slot={slotId}
                            data-ad-format="auto"
                            data-full-width-responsive="false"
                            aria-label={`Advertisement (${position})`}
                        />
                    </>
                ) : (
                    <>
                        <Image
                            src={config.mobile.placeholder}
                            alt="Mad Brain ad space"
                            width={config.mobile.w}
                            height={config.mobile.h}
                            className="block h-full w-auto object-contain sm:hidden"
                        />
                        <Image
                            src={config.desktop.placeholder}
                            alt="Mad Brain ad space"
                            width={config.desktop.w}
                            height={config.desktop.h}
                            className="hidden h-full w-auto object-contain sm:block"
                        />
                    </>
                )}
            </div>
        </div>
    )
}