// components/chat/ChatScaffold.tsx
"use client"

import { useCallback, useEffect, useRef, useState } from "react"

export type ChatRole = "user" | "alyssa" | "human"

export type ChatAction = {
    label: string
    href: string
}

export type UiMessage = {
    id: string
    from: ChatRole
    body: string
    at: string
    actions?: ChatAction[]
}

const GREETING =
    "Hi! I'm Alyssa from Mad Brain. What brings you here today? I can help with project scoping, pricing questions, or just point you to the right page."

const CANNED_REPLY =
    "Thanks — our team has been notified and will respond shortly. In the meantime, you can browse our services or book a call directly."

const VISITOR_KEY = "madbrain_visitor_id"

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

export type ChatScaffold = {
    messages: UiMessage[]
    input: string
    setInput: (value: string) => void
    send: () => Promise<void>
    sending: boolean
}

/**
 * Message-handling logic for the Alyssa chat. Owns the message list, the
 * greeting timer, session start, and the canned reply. Designed to be hosted
 * inside a long-lived ChatWindow so state survives open/close within a page.
 *
 * FUTURE-READY (do not implement now):
 * - Replace CANNED_REPLY with a real Anthropic Claude API response.
 * - Add a "Talk to a human" handoff action that notifies the team group.
 * - Prompt for an email after the visitor's 3rd message.
 * - Surface live sessions inside the future PM/CRM admin view.
 */
export function useChatScaffold(open: boolean): ChatScaffold {
    const [messages, setMessages] = useState<UiMessage[]>([])
    const [input, setInput] = useState("")
    const [sending, setSending] = useState(false)

    const greetedRef = useRef(false)
    const startedRef = useRef(false)
    const sessionIdRef = useRef<string | null>(null)

    // Greeting after a 1.5s delay on first open.
    useEffect(() => {
        if (!open || greetedRef.current) return
        greetedRef.current = true
        const timer = setTimeout(() => {
            setMessages((prev) =>
                prev.length === 0
                    ? [{ id: uid(), from: "alyssa", body: GREETING, at: new Date().toISOString() }]
                    : prev,
            )
        }, 1500)
        return () => clearTimeout(timer)
    }, [open])

    const send = useCallback(async () => {
        const body = input.trim()
        if (!body || sending) return

        setInput("")
        setSending(true)
        setMessages((prev) => [
            ...prev,
            { id: uid(), from: "user", body, at: new Date().toISOString() },
        ])

        const page = typeof window !== "undefined" ? window.location.pathname : "/"
        const referrer =
            typeof document !== "undefined" && document.referrer ? document.referrer : "direct"

        try {
            if (!startedRef.current) {
                startedRef.current = true
                const sessionId = uid()
                sessionIdRef.current = sessionId
                await fetch("/api/chat/start", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        sessionId,
                        visitorId: getVisitorId(),
                        page,
                        referrer,
                        greeting: GREETING,
                        message: body,
                    }),
                })
            } else if (sessionIdRef.current) {
                await fetch("/api/chat/message", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ sessionId: sessionIdRef.current, from: "user", body }),
                })
            }
        } catch (err) {
            // Visitor never sees backend failures — the chat keeps working visually.
            console.error("[chat] send failed", err)
        }

        // Canned acknowledgement until the AI is wired in later.
        const replyTimer = setTimeout(() => {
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
        }, 700)

        if (sessionIdRef.current) {
            void fetch("/api/chat/message", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    sessionId: sessionIdRef.current,
                    from: "alyssa",
                    body: CANNED_REPLY,
                }),
            }).catch((err) => console.error("[chat] reply persist failed", err))
        }

        setSending(false)
        return () => clearTimeout(replyTimer)
    }, [input, sending])

    return { messages, input, setInput, send, sending }
}