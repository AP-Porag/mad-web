// components/shared/FeedbackReactions.tsx
"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Reaction = "helpful" | "confused" | "unhelpful"

type FeedbackReactionsProps = {
    pageType: "blog" | "tool"
    slug: string
    className?: string
}

const SESSION_KEY = "madbrain_session_id"
const REACTED_KEY_PREFIX = "madbrain_reacted:"

const REACTIONS: { id: Reaction; emoji: string; label: string }[] = [
    { id: "helpful", emoji: "👍", label: "Helpful" },
    { id: "confused", emoji: "🤔", label: "Confused" },
    { id: "unhelpful", emoji: "👎", label: "Not helpful" },
]

function getSessionId(): string {
    let id = window.localStorage.getItem(SESSION_KEY)
    if (!id) {
        id = crypto.randomUUID()
        window.localStorage.setItem(SESSION_KEY, id)
    }
    return id
}

export function FeedbackReactions({ pageType, slug, className }: FeedbackReactionsProps): React.JSX.Element {
    const reactedKey = `${REACTED_KEY_PREFIX}${pageType}:${slug}`
    const [reacted, setReacted] = useState<Reaction | null>(null)
    const [showFollowUp, setShowFollowUp] = useState(false)
    const [feedback, setFeedback] = useState("")
    const [sendingFollowUp, setSendingFollowUp] = useState(false)
    const [followUpSent, setFollowUpSent] = useState(false)

    useEffect(() => {
        try {
            const saved = window.localStorage.getItem(reactedKey)
            if (saved === "helpful" || saved === "confused" || saved === "unhelpful") {
                setReacted(saved)
            }
        } catch {
            // Storage unavailable; reactions still work for the session.
        }
    }, [reactedKey])

    async function submitReaction(reaction: Reaction, feedbackText?: string): Promise<boolean> {
        try {
            const response = await fetch("/api/reactions", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    sessionId: getSessionId(),
                    pageType,
                    slug,
                    reaction,
                    ...(feedbackText ? { feedback: feedbackText } : {}),
                }),
            })
            return response.ok
        } catch {
            return false
        }
    }

    async function handleReaction(reaction: Reaction): Promise<void> {
        if (reacted) return
        setReacted(reaction)
        try {
            window.localStorage.setItem(reactedKey, reaction)
        } catch {
            // Non-fatal.
        }
        if (reaction === "unhelpful") setShowFollowUp(true)
        await submitReaction(reaction)
    }

    async function handleFollowUpSubmit(): Promise<void> {
        if (feedback.trim().length === 0 || !reacted) return
        setSendingFollowUp(true)
        const ok = await submitReaction(reacted, feedback.trim())
        setSendingFollowUp(false)
        if (ok) {
            setFollowUpSent(true)
            setShowFollowUp(false)
            toast.success("Thanks — that helps us improve.")
        } else {
            toast.error("Something went wrong. Try again.")
        }
    }

    return (
        <div className={cn("flex flex-col gap-3", className)}>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Was this helpful?</span>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Page feedback">
                {REACTIONS.map((option) => {
                    const isSelected = reacted === option.id
                    return (
                        <button
                            key={option.id}
                            type="button"
                            onClick={() => void handleReaction(option.id)}
                            disabled={reacted !== null}
                            aria-pressed={isSelected}
                            className={cn(
                                "inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                                "disabled:cursor-default",
                                isSelected
                                    ? "border-accent bg-accent/5 text-foreground"
                                    : "border-border bg-background text-muted-foreground",
                                reacted === null && "hover:border-accent/40 hover:text-foreground",
                                reacted !== null && !isSelected && "opacity-50",
                            )}
                        >
                            <span aria-hidden>{option.emoji}</span>
                            {option.label}
                        </button>
                    )
                })}
            </div>

            {reacted && !showFollowUp ? (
                <p className="text-sm text-muted-foreground" role="status">
                    Thanks for the feedback.
                </p>
            ) : null}

            {showFollowUp && !followUpSent ? (
                <div className="mt-1 max-w-md">
                    <Label htmlFor="feedback-followup" className="text-sm text-foreground">
                        Anything we can improve?
                    </Label>
                    <Textarea
                        id="feedback-followup"
                        value={feedback}
                        onChange={(event) => setFeedback(event.target.value)}
                        rows={3}
                        maxLength={1000}
                        placeholder="Tell us what was missing or confusing."
                        className="mt-2 resize-none"
                    />
                    <div className="mt-3">
                        <Button
                            type="button"
                            size="sm"
                            onClick={() => void handleFollowUpSubmit()}
                            disabled={sendingFollowUp || feedback.trim().length === 0}
                        >
                            {sendingFollowUp ? "Sending…" : "Send feedback"}
                        </Button>
                    </div>
                </div>
            ) : null}
        </div>
    )
}