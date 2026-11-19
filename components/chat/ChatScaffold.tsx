// components/chat/ChatScaffold.tsx — FULL REPLACEMENT
"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { toast } from "sonner"

import { useBotProtection, type BotProtection } from "@/components/shared/useBotProtection"
import { BOT_ACTIONS, getBotErrorMessage } from "@/lib/bot-protection-shared"

export type ChatRole = "user" | "alyssa" | "human"

export type ChatAction = {
    label: string
    href: string
}

export type PendingAttachment = {
    name: string
    mediaType: string
    size: number
    data: string
}

export type UiMessage = {
    id: string
    from: ChatRole
    body: string
    at: string
    attachmentName?: string
    actions?: ChatAction[]
}

const VERIFY_FAILED_MESSAGE =
    "We couldn't confirm you're not a bot. Refresh the page and try again, or email hello@madbrain.dev."

const CANNED_REPLY =
    "Thanks — our team has been notified and will respond shortly. In the meantime, you can browse our services or book a call directly."

const VISITOR_KEY = "madbrain_visitor_id"
const STATE_KEY = "madbrain_chat_state_v1"
const STATE_TTL_MS = 30 * 24 * 60 * 60 * 1000 // 30 days
const RETURN_GREETING_GAP_MS = 30 * 60 * 1000 // re-greet after 30+ min away
const SUMMARY_EVERY_N_USER_MESSAGES = 3
const MAX_STORED_MESSAGES = 60

type PersistedState = {
    sessionId: string | null
    chatToken?: string | null
    started: boolean
    greeted: boolean
    messages: UiMessage[]
    history: { role: "user" | "assistant"; content: string }[]
    userMsgCount: number
    lastSummaryAtCount: number
    followUpEmailAllowed: boolean
    lastSeenAt: number
    savedAt: number
}

function uid(): string {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
        return crypto.randomUUID()
    }
    return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

function getVisitorId(): string {
    if (typeof window === "undefined") return "unknown"
    let id = window.localStorage.getItem(VISITOR_KEY)
    if (!id) {
        id = uid()
        window.localStorage.setItem(VISITOR_KEY, id)
    }
    return id
}

function getTimezone(): string | undefined {
    try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
    } catch {
        return undefined
    }
}

function getLocalTimeLabel(): string {
    return new Date().toLocaleString(undefined, {
        weekday: "long",
        hour: "numeric",
        minute: "2-digit",
    })
}

/** Page-aware first greeting. */
function greetingForPath(pathname: string): string {
    const base = "Hey, I'm Alyssa — Client Partner at Mad Brain. Thanks for reaching out."
    if (pathname.startsWith("/services/")) {
        return `${base} Looking into this service? Happy to walk you through what a build like that involves — what's the problem you're trying to solve?`
    }
    if (pathname === "/services") {
        return `${base} Browsing what we build? Tell me what's slow or breaking in your business and I'll point you to the right fit.`
    }
    if (pathname.startsWith("/tools")) {
        return `${base} Trying to get a feel for cost or scope? I can give you a rough direction in a couple of minutes — what are you thinking of building?`
    }
    if (pathname.startsWith("/work")) {
        return `${base} Want to know how we'd approach something like this for your business? Tell me a bit about what you do.`
    }
    if (pathname.startsWith("/contact")) {
        return `${base} You can reach the team here anytime — or just tell me what you need and I'll get things moving right now.`
    }
    if (pathname.startsWith("/about") || pathname.startsWith("/process")) {
        return `${base} Getting to know us? Ask me anything about how we work — or tell me what you're looking to build.`
    }
    return `${base} What brings you here today? I can help with project scoping, pricing questions, or just point you to the right page.`
}

/** Warm return greeting based on how long they've been away. */
function returnGreetingForGap(gapMs: number): string {
    const hours = gapMs / (60 * 60 * 1000)
    if (hours < 3) {
        return "Welcome back — good to see you again so soon. Want to pick up where we left off?"
    }
    if (hours < 24) {
        return "Welcome back, and thanks for returning. I've kept everything from earlier — shall we continue where we left off?"
    }
    if (hours < 24 * 7) {
        return "Lovely to see you back — thanks so much for returning. Our earlier conversation is all here; want to pick it up, or has something new come up?"
    }
    return "Welcome back — really glad you returned. It's been a little while, but I've kept our whole conversation. Want to continue from where we were, or start fresh on something new?"
}

function loadState(): PersistedState | null {
    try {
        const raw = window.localStorage.getItem(STATE_KEY)
        if (!raw) return null
        const state = JSON.parse(raw) as PersistedState
        if (!state.savedAt || Date.now() - state.savedAt > STATE_TTL_MS) {
            window.localStorage.removeItem(STATE_KEY)
            return null
        }
        return state
    } catch {
        return null
    }
}

export type ChatScaffold = {
    messages: UiMessage[]
    input: string
    setInput: (value: string) => void
    attachment: PendingAttachment | null
    setAttachment: (file: PendingAttachment | null) => void
    send: () => Promise<void>
    sending: boolean
    /** Honeypot + Turnstile are only rendered until the session is verified once. */
    verification: {
        needed: boolean
        honeypot: BotProtection["honeypot"]
        turnstileProps: BotProtection["turnstileProps"]
    }
}

export function useChatScaffold(open: boolean): ChatScaffold {
    const [messages, setMessages] = useState<UiMessage[]>([])
    const [input, setInput] = useState("")
    const [attachment, setAttachment] = useState<PendingAttachment | null>(null)
    const [sending, setSending] = useState(false)

    const greetedRef = useRef(false)
    const startedRef = useRef(false)
    const sessionIdRef = useRef<string | null>(null)
    const userMsgCountRef = useRef(0)
    const lastSummaryAtCountRef = useRef(0)
    const followUpEmailAllowedRef = useRef(true)
    const historyRef = useRef<{ role: "user" | "assistant"; content: string }[]>([])
    const restoredRef = useRef(false)
    const returnGapMsRef = useRef<number>(0)
    const isReturningRef = useRef(false)
    const greetingRef = useRef<string>("")
    const chatTokenRef = useRef<string | null>(null)
    const [verified, setVerified] = useState<boolean>(() =>
        typeof window !== "undefined" && Boolean(loadState()?.chatToken),
    )
    const bot = useBotProtection(BOT_ACTIONS.chat)
    const { collect: collectBotFields, reset: resetBot } = bot

    // ---- Restore persisted conversation (30-day session) ----
    useEffect(() => {
        if (restoredRef.current) return
        restoredRef.current = true

        const pathname = window.location.pathname
        greetingRef.current = greetingForPath(pathname)

        const state = loadState()
        if (!state || state.messages.length === 0) return

        sessionIdRef.current = state.sessionId
        chatTokenRef.current = state.chatToken ?? null
        startedRef.current = state.started
        greetedRef.current = state.greeted
        userMsgCountRef.current = state.userMsgCount
        lastSummaryAtCountRef.current = state.lastSummaryAtCount
        followUpEmailAllowedRef.current = state.followUpEmailAllowed
        historyRef.current = state.history

        const gapMs = Date.now() - (state.lastSeenAt ?? state.savedAt)
        returnGapMsRef.current = gapMs

        if (gapMs > RETURN_GREETING_GAP_MS && state.started) {
            isReturningRef.current = true
            const reGreeting = returnGreetingForGap(gapMs)
            const reMsg: UiMessage = {
                id: uid(),
                from: "alyssa",
                body: reGreeting,
                at: new Date().toISOString(),
            }
            setMessages([...state.messages, reMsg])
            historyRef.current = [
                ...historyRef.current,
                { role: "assistant", content: reGreeting },
            ]
            if (state.sessionId) {
                void fetch("/api/chat/message", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        sessionId: state.sessionId,
                        chatToken: state.chatToken ?? undefined,
                        from: "alyssa",
                        body: reGreeting,
                    }),
                }).catch(() => undefined)
            }
        } else {
            setMessages(state.messages)
        }
    }, [])

    // ---- Persist on every change ----
    useEffect(() => {
        if (!restoredRef.current) return
        try {
            const state: PersistedState = {
                sessionId: sessionIdRef.current,
                chatToken: chatTokenRef.current,
                started: startedRef.current,
                greeted: greetedRef.current,
                messages: messages.slice(-MAX_STORED_MESSAGES),
                history: historyRef.current.slice(-MAX_STORED_MESSAGES),
                userMsgCount: userMsgCountRef.current,
                lastSummaryAtCount: lastSummaryAtCountRef.current,
                followUpEmailAllowed: followUpEmailAllowedRef.current,
                lastSeenAt: Date.now(),
                savedAt: Date.now(),
            }
            window.localStorage.setItem(STATE_KEY, JSON.stringify(state))
        } catch {
            // storage full or blocked — chat keeps working in memory
        }
    }, [messages])

    // ---- First-time greeting after 1.5s on first open ----
    useEffect(() => {
        if (!open || greetedRef.current) return
        greetedRef.current = true
        const timer = setTimeout(() => {
            setMessages((prev) => {
                if (prev.length > 0) return prev
                const greeting = greetingRef.current || greetingForPath(window.location.pathname)
                return [{ id: uid(), from: "alyssa", body: greeting, at: new Date().toISOString() }]
            })
        }, 1500)
        return () => clearTimeout(timer)
    }, [open])

    const requestSummary = useCallback((reason: "interval" | "close") => {
        const sessionId = sessionIdRef.current
        const history = historyRef.current
        const userCount = userMsgCountRef.current
        if (!sessionId || history.length < 2) return
        if (userCount < 2) return
        if (reason === "close" && userCount - lastSummaryAtCountRef.current < 1) return

        lastSummaryAtCountRef.current = userCount
        const page = typeof window !== "undefined" ? window.location.pathname : "/"
        const payload = JSON.stringify({
            sessionId,
            chatToken: chatTokenRef.current ?? undefined,
            page,
            messages: history.slice(-40),
            allowFollowUpEmail: followUpEmailAllowedRef.current,
        })
        followUpEmailAllowedRef.current = false

        if (reason === "close" && typeof navigator !== "undefined" && navigator.sendBeacon) {
            navigator.sendBeacon(
                "/api/chat/summary",
                new Blob([payload], { type: "application/json" }),
            )
        } else {
            void fetch("/api/chat/summary", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: payload,
                keepalive: true,
            }).catch((err) => console.error("[chat] summary failed", err))
        }
    }, [])

    useEffect(() => {
        const onPageHide = (): void => requestSummary("close")
        window.addEventListener("pagehide", onPageHide)
        return () => window.removeEventListener("pagehide", onPageHide)
    }, [requestSummary])

    /** Verifies the session once (honeypot + timing + Turnstile) and stores the signed chat token. */
    const verifySession = useCallback(
        async (sessionId: string): Promise<{ ok: true } | { ok: false; message: string }> => {
            try {
                const botFields = await collectBotFields()
                const res = await fetch("/api/chat/verify", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ sessionId, ...botFields }),
                })
                const data = (await res.json().catch(() => null)) as { chatToken?: string } | null
                resetBot()
                if (res.ok && data?.chatToken) {
                    chatTokenRef.current = data.chatToken
                    setVerified(true)
                    return { ok: true }
                }
                return { ok: false, message: getBotErrorMessage(data) ?? VERIFY_FAILED_MESSAGE }
            } catch {
                resetBot()
                return { ok: false, message: VERIFY_FAILED_MESSAGE }
            }
        },
        [collectBotFields, resetBot],
    )

    const send = useCallback(async () => {
        const body = input.trim()
        const file = attachment
        if ((!body && !file) || sending) return

        setSending(true)

        // One human check per chat session, before anything reaches the API.
        if (!chatTokenRef.current) {
            if (!sessionIdRef.current) sessionIdRef.current = uid()
            const verification = await verifySession(sessionIdRef.current)
            if (!verification.ok) {
                setSending(false)
                toast.error(verification.message)
                return
            }
        }

        const displayBody = body || `Sent a file: ${file?.name ?? ""}`
        setInput("")
        setAttachment(null)

        setMessages((prev) => [
            ...prev,
            {
                id: uid(),
                from: "user",
                body: displayBody,
                at: new Date().toISOString(),
                attachmentName: file?.name,
            },
        ])

        historyRef.current = [...historyRef.current, { role: "user", content: displayBody }]
        userMsgCountRef.current += 1

        const page = typeof window !== "undefined" ? window.location.pathname : "/"
        const referrer =
            typeof document !== "undefined" && document.referrer ? document.referrer : "direct"

        // Session id was created (and verified) above; keep using it.
        const sessionId = sessionIdRef.current
        const chatToken = chatTokenRef.current ?? undefined

        try {
            if (!startedRef.current) {
                startedRef.current = true
                await fetch("/api/chat/start", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        sessionId,
                        chatToken,
                        visitorId: getVisitorId(),
                        page,
                        referrer,
                        timezone: getTimezone(),
                        greeting: greetingRef.current || greetingForPath(page),
                        message: displayBody,
                    }),
                })
            } else if (sessionId) {
                await fetch("/api/chat/message", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ sessionId, chatToken, from: "user", body: displayBody }),
                })
            }
        } catch (err) {
            console.error("[chat] send failed", err)
        }

        // Ask Alyssa for a reply — with full visitor context.
        let replyText: string | null = null
        try {
            const res = await fetch("/api/chat/reply", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    sessionId,
                    chatToken,
                    messages: historyRef.current.slice(-30),
                    context: {
                        timezone: getTimezone(),
                        localTime: getLocalTimeLabel(),
                        page,
                        isReturning: isReturningRef.current,
                        returnGapHours: isReturningRef.current
                            ? Math.round(returnGapMsRef.current / (60 * 60 * 1000))
                            : undefined,
                    },
                    ...(file
                        ? {
                            attachment: {
                                name: file.name,
                                mediaType: file.mediaType,
                                data: file.data,
                            },
                        }
                        : {}),
                }),
            })
            if (res.ok) {
                const data = (await res.json()) as { reply?: string | null }
                replyText = data.reply ?? null
            } else if (res.status === 401) {
                // Token expired or invalid — the next message re-verifies.
                chatTokenRef.current = null
                setVerified(false)
            }
        } catch (err) {
            console.error("[chat] reply failed", err)
        }

        if (replyText) {
            historyRef.current = [...historyRef.current, { role: "assistant", content: replyText }]
            setMessages((prev) => [
                ...prev,
                { id: uid(), from: "alyssa", body: replyText!, at: new Date().toISOString() },
            ])
        } else {
            historyRef.current = [...historyRef.current, { role: "assistant", content: CANNED_REPLY }]
            setMessages((prev) => [
                ...prev,
                {
                    id: uid(),
                    from: "alyssa",
                    body: CANNED_REPLY,
                    at: new Date().toISOString(),
                    actions: [
                        { label: "Browse services", href: "/services" },
                        { label: "Book a call", href: "/book" },
                    ],
                },
            ])
            if (sessionId) {
                void fetch("/api/chat/message", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ sessionId, chatToken, from: "alyssa", body: CANNED_REPLY }),
                }).catch((err) => console.error("[chat] fallback persist failed", err))
            }
        }

        setSending(false)

        if (
            userMsgCountRef.current >= SUMMARY_EVERY_N_USER_MESSAGES &&
            userMsgCountRef.current - lastSummaryAtCountRef.current >=
            SUMMARY_EVERY_N_USER_MESSAGES
        ) {
            requestSummary("interval")
        }
    }, [input, attachment, sending, requestSummary, verifySession])

    return {
        messages,
        input,
        setInput,
        attachment,
        setAttachment,
        send,
        sending,
        verification: {
            needed: !verified,
            honeypot: bot.honeypot,
            turnstileProps: bot.turnstileProps,
        },
    }
}
