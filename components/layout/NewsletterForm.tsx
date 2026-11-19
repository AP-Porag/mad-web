// components/layout/NewsletterForm.tsx

"use client"

import { useId, useState } from "react"
import { ArrowRight, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { z } from "zod"

import { Honeypot } from "@/components/shared/Honeypot"
import { Turnstile } from "@/components/shared/Turnstile"
import { useBotProtection } from "@/components/shared/useBotProtection"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BOT_ACTIONS, getBotErrorMessage } from "@/lib/bot-protection-shared"
import { cn } from "@/lib/utils"

const NewsletterSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, "Please enter your email.")
        .email("Please enter a valid email."),
})

type SubmissionState = "idle" | "submitting" | "success"

export default function NewsletterForm(): React.JSX.Element {
    const fieldId = useId()
    const consentId = `${fieldId}-consent`
    const errorId = `${fieldId}-error`

    const [email, setEmail] = useState<string>("")
    const [error, setError] = useState<string | null>(null)
    const [state, setState] = useState<SubmissionState>("idle")
    // Lazy: the footer is on every page, so Turnstile only loads once someone interacts with this form.
    const bot = useBotProtection(BOT_ACTIONS.newsletter, { lazy: true })

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault()
        if (state === "submitting") return

        const result = NewsletterSchema.safeParse({ email })
        if (!result.success) {
            const message = result.error.issues[0]?.message ?? "Please enter a valid email."
            setError(message)
            return
        }

        setError(null)
        setState("submitting")

        // Optimistic UI: clear the field immediately so the user sees fast feedback.
        const submittedEmail = result.data.email
        setEmail("")

        try {
            const botFields = await bot.collect()
            const response = await fetch("/api/newsletter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: submittedEmail,
                    source: "footer",
                    consent: true,
                    ...botFields,
                }),
            })

            if (!response.ok) {
                const botMessage = getBotErrorMessage(await response.json().catch(() => null))
                if (botMessage) {
                    bot.reset()
                    setState("idle")
                    setEmail(submittedEmail)
                    toast.error(botMessage)
                    return
                }
                throw new Error(`Request failed: ${response.status}`)
            }

            bot.reset()
            setState("success")
            toast.success("You're on the list. Talk soon.")
        } catch {
            bot.reset()
            setState("idle")
            setEmail(submittedEmail)
            toast.error("Something went wrong. Try again or email us directly.")
        }
    }

    const isSubmitting = state === "submitting"
    const isSuccess = state === "success"
    const describedBy = error ? `${errorId} ${consentId}` : consentId

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Newsletter signup"
            className="flex flex-col gap-2"
            onFocusCapture={bot.activate}
            onPointerEnter={bot.activate}
        >
            <Honeypot id={`${fieldId}-website`} onMount={bot.honeypot} />
            <label htmlFor={fieldId} className="sr-only">
                Email address
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                    id={fieldId}
                    type="email"
                    name="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(event) => {
                        setEmail(event.target.value)
                        if (error) setError(null)
                        if (state === "success") setState("idle")
                    }}
                    disabled={isSubmitting || isSuccess}
                    aria-invalid={error ? "true" : "false"}
                    aria-describedby={describedBy}
                    required
                    className={cn(
                        "h-10 bg-background",
                        error && "border-destructive focus-visible:ring-destructive"
                    )}
                />
                <Button
                    type="submit"
                    disabled={isSubmitting || isSuccess}
                    className="h-10 shrink-0"
                    aria-label={isSubmitting ? "Submitting" : "Subscribe to newsletter"}
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                            <span>Sending</span>
                        </>
                    ) : isSuccess ? (
                        <span>Subscribed</span>
                    ) : (
                        <>
                            <span>Subscribe</span>
                            <ArrowRight aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
                        </>
                    )}
                </Button>
            </div>

            {bot.active ? <Turnstile {...bot.turnstileProps} /> : null}

            {error ? (
                <p
                    id={errorId}
                    role="alert"
                    className="text-xs text-destructive"
                >
                    {error}
                </p>
            ) : null}

            <p id={consentId} className="text-xs text-muted-foreground">
                Get one email a month. Unsubscribe anytime.
            </p>
        </form>
    )
}