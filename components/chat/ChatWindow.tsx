// components/chat/ChatWindow.tsx
"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Paperclip, Send, X } from "lucide-react"
import { AnimatePresence, motion, type PanInfo } from "motion/react"
import { toast } from "sonner"

import { AlyssaAvatar } from "@/components/chat/AlyssaAvatar"
import { Honeypot } from "@/components/shared/Honeypot"
import { Turnstile } from "@/components/shared/Turnstile"
import {
    useChatScaffold,
    type PendingAttachment,
    type UiMessage,
} from "@/components/chat/ChatScaffold"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ChatWindowProps = {
    open: boolean
    onClose: () => void
}

const MAX_FILE_BYTES = 3 * 1024 * 1024 // keep in sync with /api/chat/reply

const ACCEPTED_TYPES: Record<string, string> = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/webp": ".webp",
    "image/gif": ".gif",
    "application/pdf": ".pdf",
    "text/csv": ".csv",
    "application/vnd.ms-excel": ".xls",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": ".xlsx",
}

function formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function ChatWindow({ open, onClose }: ChatWindowProps): React.JSX.Element {
    const { messages, input, setInput, attachment, setAttachment, send, sending, verification } =
        useChatScaffold(open)
    const inputRef = useRef<HTMLInputElement>(null)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const listRef = useRef<HTMLDivElement>(null)
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const mq = window.matchMedia("(max-width: 639px)")
        const update = (): void => setIsMobile(mq.matches)
        update()
        mq.addEventListener("change", update)
        return () => mq.removeEventListener("change", update)
    }, [])

    useEffect(() => {
        if (!open) return
        const timer = setTimeout(() => inputRef.current?.focus(), 350)
        return () => clearTimeout(timer)
    }, [open])

    useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent): void => {
            if (e.key === "Escape") onClose()
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [open, onClose])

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

    const onPickFile = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const file = e.target.files?.[0]
        e.target.value = ""
        if (!file) return

        if (!ACCEPTED_TYPES[file.type]) {
            toast.error("That file type isn't supported. Try an image, PDF, Excel, or CSV.")
            return
        }
        if (file.size > MAX_FILE_BYTES) {
            toast.error("File is too large. Please keep it under 3 MB.")
            return
        }

        const reader = new FileReader()
        reader.onload = () => {
            const result = reader.result
            if (typeof result !== "string") return
            const base64 = result.split(",")[1]
            if (!base64) return
            const pending: PendingAttachment = {
                name: file.name,
                mediaType: file.type,
                size: file.size,
                data: base64,
            }
            setAttachment(pending)
        }
        reader.onerror = () => toast.error("Couldn't read that file. Please try again.")
        reader.readAsDataURL(file)
    }

    return (
        <AnimatePresence>
            {open ? (
                <motion.div
                    role="dialog"
                    aria-label="Chat with Alyssa, Client Partner at Mad Brain"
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
                    <header className="relative flex items-center gap-3 border-b border-border bg-muted/40 px-4 py-3">
            <span
                aria-hidden="true"
                className="absolute left-1/2 top-1.5 h-1 w-10 -translate-x-1/2 rounded-full bg-border sm:hidden"
            />
                        <AlyssaAvatar size={38} />
                        <div className="min-w-0 flex-1">
                            <p className="font-sans text-sm font-semibold text-foreground">
                                Alyssa
                                <span className="ml-1.5 font-normal text-muted-foreground">
                  · Client Partner
                </span>
                            </p>
                            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <span aria-hidden="true" className="size-2 rounded-full bg-green-500" />
                                Online · replies in minutes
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
                        {verification.needed ? (
                            <>
                                <Honeypot id="alyssa-website" onMount={verification.honeypot} />
                                <Turnstile {...verification.turnstileProps} className="mb-2 flex justify-center" />
                            </>
                        ) : null}
                        {attachment ? (
                            <div className="mb-2 flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2">
                                <Paperclip
                                    aria-hidden="true"
                                    className="size-4 shrink-0 text-muted-foreground"
                                    strokeWidth={1.5}
                                />
                                <span className="min-w-0 flex-1 truncate text-xs text-foreground">
                  {attachment.name}
                                    <span className="ml-1.5 text-muted-foreground">
                    {formatBytes(attachment.size)}
                  </span>
                </span>
                                <button
                                    type="button"
                                    onClick={() => setAttachment(null)}
                                    aria-label="Remove attached file"
                                    className="rounded-md p-0.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                >
                                    <X aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                                </button>
                            </div>
                        ) : null}

                        <div className="flex items-end gap-2">
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept={Object.values(ACCEPTED_TYPES).join(",")}
                                onChange={onPickFile}
                                className="sr-only"
                                aria-label="Attach a file"
                                tabIndex={-1}
                            />
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                aria-label="Attach an image, PDF, Excel, or CSV file"
                                className="rounded-lg border border-input p-2.5 text-muted-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                            >
                                <Paperclip aria-hidden="true" className="size-4" strokeWidth={1.5} />
                            </button>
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
                                disabled={(!input.trim() && !attachment) || sending}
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
                    {message.attachmentName ? (
                        <span
                            className={cn(
                                "mb-1.5 flex items-center gap-1.5 text-xs",
                                isUser ? "text-accent-foreground/80" : "text-muted-foreground",
                            )}
                        >
              <Paperclip aria-hidden="true" className="size-3" strokeWidth={1.5} />
                            {message.attachmentName}
            </span>
                    ) : null}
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
