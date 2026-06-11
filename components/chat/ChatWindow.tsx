// components/chat/ChatWindow.tsx
"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Send, X } from "lucide-react"
import { AnimatePresence, motion, type PanInfo } from "motion/react"

import { AlyssaAvatar } from "@/components/chat/AlyssaAvatar"
import { useChatScaffold, type UiMessage } from "@/components/chat/ChatScaffold"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ChatWindowProps = {
    open: boolean
    onClose: () => void
}

export function ChatWindow({ open, onClose }: ChatWindowProps): React.JSX.Element {
    const { messages, input, setInput, send, sending } = useChatScaffold(open)
    const inputRef = useRef<HTMLInputElement>(null)
    const listRef = useRef<HTMLDivElement>(null)
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const mq = window.matchMedia("(max-width: 639px)")
        const update = (): void => setIsMobile(mq.matches)
        update()
        mq.addEventListener("change", update)
        return () => mq.removeEventListener("change", update)
    }, [])

    // Focus the input shortly after the panel opens.
    useEffect(() => {
        if (!open) return
        const timer = setTimeout(() => inputRef.current?.focus(), 350)
        return () => clearTimeout(timer)
    }, [open])

    // Escape closes the panel.
    useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent): void => {
            if (e.key === "Escape") onClose()
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [open, onClose])

    // Auto-scroll to newest message.
    useEffect(() => {
        listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" })
    }, [messages, sending])

    const handleDragEnd = (_: unknown, info: PanInfo): void => {
        if (info.offset.y > 120) onClose()
    }

    const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            void send()
        }
    }

    return (
        <AnimatePresence>
            {open ? (
                <motion.div
                    role="dialog"
                    aria-label="Chat with Alyssa from Mad Brain"
                    aria-modal="false"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    drag={isMobile ? "y" : false}
                    dragDirectionLock
                    dragConstraints={{ top: 0, bottom: 0 }}
                    dragElastic={{ top: 0, bottom: 0.4 }}
                    onDragEnd={isMobile ? handleDragEnd : undefined}
                    className={cn(
                        "fixed z-[70] flex flex-col overflow-hidden border border-border bg-background shadow-2xl",
                        "inset-0 rounded-none",
                        "sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[560px] sm:w-[380px] sm:rounded-2xl",
                    )}
                >
                    <header className="flex items-center gap-3 border-b border-border bg-muted/40 px-4 py-3">
                        <span
                            aria-hidden="true"
                            className="absolute left-1/2 top-1.5 h-1 w-10 -translate-x-1/2 rounded-full bg-border sm:hidden"
                        />
                        <AlyssaAvatar size={36} />
                        <div className="min-w-0 flex-1">
                            <p className="font-sans text-sm font-semibold text-foreground">Alyssa</p>
                            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <span
                                    aria-hidden="true"
                                    className="size-2 rounded-full bg-green-500"
                                />
                                Online · Mad Brain
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close chat"
                            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        >
                            <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
                        </button>
                    </header>

                    <div
                        ref={listRef}
                        role="log"
                        aria-live="polite"
                        aria-relevant="additions"
                        aria-label="Conversation"
                        className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
                    >
                        {messages.map((message) => (
                            <MessageRow key={message.id} message={message} />
                        ))}
                        {sending ? <TypingIndicator /> : null}
                    </div>

                    <div className="border-t border-border p-3">
                        <div className="flex items-end gap-2">
                            <label htmlFor="alyssa-input" className="sr-only">
                                Type your message to Alyssa
                            </label>
                            <input
                                id="alyssa-input"
                                ref={inputRef}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={onInputKeyDown}
                                placeholder="Type a message…"
                                autoComplete="off"
                                className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                            />
                            <Button
                                type="button"
                                size="icon"
                                onClick={() => void send()}
                                disabled={!input.trim() || sending}
                                aria-label="Send message"
                                className="rounded-lg"
                            >
                                <Send aria-hidden="true" className="size-4" strokeWidth={1.5} />
                            </Button>
                        </div>
                        <p className="mt-2 text-center text-[11px] text-muted-foreground">
                            Replies usually within 24 hours
                        </p>
                    </div>
                </motion.div>
            ) : null}
        </AnimatePresence>
    )
}

function MessageRow({ message }: { message: UiMessage }): React.JSX.Element {
    const isUser = message.from === "user"
    return (
        <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
            <div className={cn("max-w-[82%] space-y-2", isUser ? "items-end" : "items-start")}>
                <div
                    className={cn(
                        "rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                        isUser
                            ? "rounded-br-md bg-accent text-accent-foreground"
                            : "rounded-bl-md bg-muted text-foreground",
                    )}
                >
                    {message.body}
                </div>
                {message.actions && message.actions.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {message.actions.map((action) => (
                            <Link
                                key={action.href}
                                href={action.href}
                                className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                            >
                                {action.label}
                            </Link>
                        ))}
                    </div>
                ) : null}
            </div>
        </div>
    )
}

function TypingIndicator(): React.JSX.Element {
    return (
        <div className="flex justify-start" aria-hidden="true">
            <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-muted px-3.5 py-3">
                {[0, 1, 2].map((i) => (
                    <motion.span
                        key={i}
                        className="size-1.5 rounded-full bg-muted-foreground"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.18 }}
                    />
                ))}
            </div>
        </div>
    )
}