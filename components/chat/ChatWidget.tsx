// components/chat/ChatWidget.tsx
"use client"

import { useCallback, useEffect, useState } from "react"
import dynamic from "next/dynamic"
import { usePathname } from "next/navigation"
import { MessageCircle, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"

const ChatWindow = dynamic(
    () => import("@/components/chat/ChatWindow").then((m) => m.ChatWindow),
    { ssr: false },
)

const OPEN_KEY = "madbrain_chat_open"
const PEEK_KEY = "madbrain_chat_peeked"
const AUTO_PEEK_MS = 30_000

/** Hidden route prefixes — chat never shows on these. */
const HIDDEN_PREFIXES = [
    "/privacy",
    "/terms",
    "/cookies",
    "/hosting-packages",
    "/book",
    "/share-your-experience",
]

/** Decides widget visibility purely from the current pathname. */
function isChatVisible(pathname: string): boolean {
    if (HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return false

    if (pathname === "/") return true
    if (pathname === "/blog") return true // blog index only, not individual posts
    if (pathname.startsWith("/services")) return true
    if (pathname.startsWith("/tools")) return true
    if (pathname.startsWith("/tools/project-cost-estimator")) return true
    if (pathname.startsWith("/work")) return true
    if (pathname.startsWith("/contact")) return true
    if (pathname.startsWith("/about")) return true
    if (pathname.startsWith("/process")) return true

    return false
}

function peekForPath(pathname: string): string {
    if (pathname.startsWith("/services")) return "Questions about this service? I'm here."
    if (pathname.startsWith("/tools")) return "Want a quick cost direction? Ask me."
    if (pathname.startsWith("/work")) return "Curious how we'd do this for you? Ask me."
    if (pathname.startsWith("/contact")) return "I can get things moving right now."
    return "Hi! Got a question? I'm here."
}

export function ChatWidget(): React.JSX.Element | null {
    const pathname = usePathname() ?? "/"
    const visible = isChatVisible(pathname)

    const [open, setOpen] = useState(false)
    const [loaded, setLoaded] = useState(false)
    const [peek, setPeek] = useState(false)

    // Restore open state across navigations.
    useEffect(() => {
        if (window.localStorage.getItem(OPEN_KEY) === "1") {
            setOpen(true)
            setLoaded(true)
        }
    }, [])

    // Auto-peek once per session, 30s after first load, only if still closed.
    useEffect(() => {
        if (!visible) return
        if (window.sessionStorage.getItem(PEEK_KEY) === "1") return
        const timer = setTimeout(() => {
            if (window.localStorage.getItem(OPEN_KEY) !== "1") {
                setPeek(true)
                window.sessionStorage.setItem(PEEK_KEY, "1")
            }
        }, AUTO_PEEK_MS)
        return () => clearTimeout(timer)
    }, [visible])

    const openChat = useCallback(() => {
        setOpen(true)
        setLoaded(true)
        setPeek(false)
        window.localStorage.setItem(OPEN_KEY, "1")
    }, [])

    const closeChat = useCallback(() => {
        setOpen(false)
        window.localStorage.setItem(OPEN_KEY, "0")
    }, [])

    if (!visible) return null

    return (
        <>
            {loaded ? <ChatWindow open={open} onClose={closeChat} /> : null}

            {!open ? (
                <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3">
                    <AnimatePresence>
                        {peek ? (
                            <motion.div
                                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                                transition={{ duration: 0.18, ease: "easeOut" }}
                                className="relative max-w-[240px] rounded-2xl rounded-br-md border border-border bg-background px-4 py-3 shadow-2xl"
                            >
                                <button
                                    type="button"
                                    onClick={openChat}
                                    className="block text-left text-sm text-foreground focus-visible:outline-none"
                                >
                                    <span className="font-semibold">Alyssa</span>
                                    <span className="mt-0.5 block text-muted-foreground">
                                        {peekForPath(pathname)}
                                    </span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setPeek(false)}
                                    aria-label="Dismiss message"
                                    className="absolute -right-1.5 -top-1.5 rounded-full border border-border bg-background p-1 text-muted-foreground shadow-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                >
                                    <X aria-hidden="true" className="size-3" strokeWidth={1.5} />
                                </button>
                            </motion.div>
                        ) : null}
                    </AnimatePresence>

                    <button
                        type="button"
                        onClick={openChat}
                        aria-label="Open chat with Alyssa"
                        className="relative flex h-[60px] w-[60px] items-center justify-center rounded-full bg-accent text-accent-foreground shadow-2xl transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        <motion.span
                            aria-hidden="true"
                            className="absolute inset-0 rounded-full bg-accent"
                            initial={{ opacity: 0.45, scale: 1 }}
                            animate={{ opacity: 0, scale: 1.6 }}
                            transition={{
                                duration: 1.4,
                                ease: "easeOut",
                                repeat: Infinity,
                                repeatDelay: 6.6,
                            }}
                        />
                        <MessageCircle
                            aria-hidden="true"
                            className="relative size-7"
                            strokeWidth={1.5}
                        />
                    </button>
                </div>
            ) : null}
        </>
    )
}
