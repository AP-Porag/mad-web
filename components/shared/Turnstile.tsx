// components/shared/Turnstile.tsx
"use client"

import { useEffect, useRef, useState } from "react"

import { TURNSTILE_SCRIPT_URL, TURNSTILE_SITE_KEY, type BotAction } from "@/lib/bot-protection-shared"
import { cn } from "@/lib/utils"

type TurnstileRenderOptions = {
    sitekey: string
    action?: string
    theme?: "auto" | "light" | "dark"
    size?: "normal" | "flexible" | "compact"
    appearance?: "always" | "execute" | "interaction-only"
    "refresh-expired"?: "auto" | "manual" | "never"
    callback?: (token: string) => void
    "expired-callback"?: () => void
    "error-callback"?: (code: string) => void
    "before-interactive-callback"?: () => void
    "after-interactive-callback"?: () => void
}

type TurnstileApi = {
    render: (container: HTMLElement, options: TurnstileRenderOptions) => string
    reset: (widgetId?: string) => void
    remove: (widgetId: string) => void
}

declare global {
    interface Window {
        turnstile?: TurnstileApi
    }
}

export type TurnstileHandle = {
    reset: () => void
}

type TurnstileProps = {
    action: BotAction
    onTokenChange: (token: string | null) => void
    onError?: () => void
    /** Receives a handle with reset() once mounted, and null on unmount. */
    onReady?: (handle: TurnstileHandle | null) => void
    className?: string
}

let scriptPromise: Promise<TurnstileApi> | null = null

function loadTurnstile(): Promise<TurnstileApi> {
    if (window.turnstile) return Promise.resolve(window.turnstile)
    if (scriptPromise) return scriptPromise

    scriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
        const script = document.createElement("script")
        script.src = TURNSTILE_SCRIPT_URL
        script.async = true
        script.defer = true
        script.onload = () => {
            if (window.turnstile) resolve(window.turnstile)
            else reject(new Error("turnstile_unavailable"))
        }
        script.onerror = () => {
            scriptPromise = null
            script.remove()
            reject(new Error("turnstile_script_failed"))
        }
        document.head.appendChild(script)
    })

    return scriptPromise
}

/**
 * Cloudflare Turnstile, rendered in "interaction-only" mode: invisible for almost
 * everyone, and only shows a checkbox when Cloudflare needs a human to click.
 * Renders nothing when NEXT_PUBLIC_TURNSTILE_SITE_KEY is unset.
 */
export function Turnstile({ action, onTokenChange, onError, onReady, className }: TurnstileProps): React.JSX.Element | null {
    const containerRef = useRef<HTMLDivElement>(null)
    const widgetIdRef = useRef<string | null>(null)
    const onTokenRef = useRef(onTokenChange)
    const onErrorRef = useRef(onError)
    const [failed, setFailed] = useState<boolean>(false)
    const [interactive, setInteractive] = useState<boolean>(false)

    useEffect(() => {
        onTokenRef.current = onTokenChange
        onErrorRef.current = onError
    })

    useEffect(() => {
        if (!onReady) return
        onReady({
            reset: () => {
                onTokenRef.current(null)
                if (widgetIdRef.current && window.turnstile) {
                    window.turnstile.reset(widgetIdRef.current)
                }
            },
        })
        return () => onReady(null)
    }, [onReady])

    useEffect(() => {
        if (!TURNSTILE_SITE_KEY) return
        let cancelled = false

        loadTurnstile()
            .then((api) => {
                if (cancelled || !containerRef.current) return
                const theme = document.documentElement.classList.contains("dark") ? "dark" : "light"
                widgetIdRef.current = api.render(containerRef.current, {
                    sitekey: TURNSTILE_SITE_KEY,
                    action,
                    theme,
                    size: "normal",
                    appearance: "interaction-only",
                    "refresh-expired": "auto",
                    callback: (token) => {
                        setFailed(false)
                        onTokenRef.current(token)
                    },
                    "expired-callback": () => onTokenRef.current(null),
                    "before-interactive-callback": () => setInteractive(true),
                    "after-interactive-callback": () => setInteractive(false),
                    "error-callback": () => {
                        setFailed(true)
                        onTokenRef.current(null)
                        onErrorRef.current?.()
                    },
                })
            })
            .catch(() => {
                if (cancelled) return
                setFailed(true)
                onTokenRef.current(null)
                onErrorRef.current?.()
            })

        return () => {
            cancelled = true
            if (widgetIdRef.current && window.turnstile) {
                try {
                    window.turnstile.remove(widgetIdRef.current)
                } catch {
                    // Widget already gone — nothing to clean up.
                }
            }
            widgetIdRef.current = null
        }
    }, [action])

    if (!TURNSTILE_SITE_KEY) return null

    // Collapsed (display: none) until Cloudflare actually needs a click, so the
    // invisible check never adds empty space or a gap to the form layout.
    return (
        <div className={cn("w-full", className, !interactive && !failed && "hidden")}>
            <div ref={containerRef} />
            {failed ? (
                <p role="alert" className="mt-2 text-xs text-destructive">
                    We couldn&apos;t run the spam check. Turn off any blocker for this site and refresh, or
                    email us directly.
                </p>
            ) : null}
        </div>
    )
}
