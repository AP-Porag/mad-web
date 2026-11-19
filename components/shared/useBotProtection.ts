// components/shared/useBotProtection.ts
"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import type { TurnstileHandle } from "@/components/shared/Turnstile"
import { TURNSTILE_SITE_KEY, type BotAction, type BotFields } from "@/lib/bot-protection-shared"

const TOKEN_WAIT_MS = 20_000

type UseBotProtectionOptions = {
    /** Lazy = don't load Turnstile until activate() is called (e.g. on first focus). For site-wide forms. */
    lazy?: boolean
}

export type BotProtection = {
    /** Pass to <Honeypot onMount={...} />. */
    honeypot: (element: HTMLInputElement | null) => void
    turnstileProps: {
        action: BotAction
        onReady: (handle: TurnstileHandle | null) => void
        onTokenChange: (token: string | null) => void
        onError: () => void
    }
    /** True when the Turnstile widget should be mounted. */
    active: boolean
    activate: () => void
    /** Collects honeypot + elapsed time + Turnstile token (waits briefly for the token if needed). */
    collect: () => Promise<BotFields>
    /** Turnstile tokens are single-use. Call after every submit if the form stays on screen. */
    reset: () => void
}

export function useBotProtection(action: BotAction, options: UseBotProtectionOptions = {}): BotProtection {
    const startedAtRef = useRef<number>(0)
    const honeypotElement = useRef<HTMLInputElement | null>(null)
    const turnstileHandle = useRef<TurnstileHandle | null>(null)
    const tokenRef = useRef<string | null>(null)
    const waitersRef = useRef<Array<(token: string | null) => void>>([])
    const [active, setActive] = useState<boolean>(!options.lazy)

    useEffect(() => {
        startedAtRef.current = Date.now()
    }, [])

    const flushWaiters = useCallback((token: string | null) => {
        const waiters = waitersRef.current
        waitersRef.current = []
        waiters.forEach((resolve) => resolve(token))
    }, [])

    const onTokenChange = useCallback(
        (token: string | null) => {
            tokenRef.current = token
            if (token) flushWaiters(token)
        },
        [flushWaiters],
    )

    const onError = useCallback(() => flushWaiters(null), [flushWaiters])

    const activate = useCallback(() => setActive(true), [])

    const honeypot = useCallback((element: HTMLInputElement | null) => {
        honeypotElement.current = element
    }, [])

    const turnstile = useCallback((handle: TurnstileHandle | null) => {
        turnstileHandle.current = handle
    }, [])

    const waitForToken = useCallback((): Promise<string | null> => {
        if (tokenRef.current) return Promise.resolve(tokenRef.current)
        return new Promise((resolve) => {
            const timer = setTimeout(() => {
                waitersRef.current = waitersRef.current.filter((fn) => fn !== done)
                resolve(null)
            }, TOKEN_WAIT_MS)
            const done = (token: string | null): void => {
                clearTimeout(timer)
                resolve(token)
            }
            waitersRef.current.push(done)
        })
    }, [])

    const collect = useCallback(async (): Promise<BotFields> => {
        setActive(true)
        const turnstileToken = TURNSTILE_SITE_KEY ? await waitForToken() : null
        return {
            website: honeypotElement.current?.value ?? "",
            elapsedMs: startedAtRef.current > 0 ? Date.now() - startedAtRef.current : 0,
            ...(turnstileToken ? { turnstileToken } : {}),
        }
    }, [waitForToken])

    const reset = useCallback(() => {
        tokenRef.current = null
        turnstileHandle.current?.reset()
    }, [])

    return {
        honeypot,
        turnstileProps: { action, onReady: turnstile, onTokenChange, onError },
        active,
        activate,
        collect,
        reset,
    }
}
