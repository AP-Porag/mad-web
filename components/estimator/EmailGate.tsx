// components/estimator/EmailGate.tsx
"use client"

import { useState } from "react"
import { ArrowRight, Lock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { formatPrice, type EstimateResult } from "@/lib/estimator"
import { cn } from "@/lib/utils"

type EmailGateProps = {
    preview: EstimateResult
    submitting: boolean
    onSubmit: (email: string) => void
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function EmailGate({ preview, submitting, onSubmit }: EmailGateProps): React.JSX.Element {
    const [email, setEmail] = useState("")
    const [error, setError] = useState<string | null>(null)

    function handleSubmit(): void {
        if (!EMAIL_REGEX.test(email.trim())) {
            setError("Please enter a valid email.")
            return
        }
        setError(null)
        onSubmit(email.trim())
    }

    return (
        <div className="rounded-xl border border-border bg-background p-6 sm:p-8">
            <div className="relative">
                <div
                    className="pointer-events-none select-none"
                    style={{ filter: "blur(10px)" }}
                    aria-hidden
                >
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Estimated range</p>
                    <p className="mt-2 font-mono text-3xl font-semibold text-foreground sm:text-4xl">
                        {formatPrice(preview.priceLow)} – {formatPrice(preview.priceHigh)}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground">
                        Estimated timeline: {preview.timelineWeeksLow}–{preview.timelineWeeksHigh} weeks
                    </p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex size-12 items-center justify-center rounded-full border border-border bg-background">
                        <Lock strokeWidth={1.5} className="size-5 text-accent" aria-hidden />
                    </span>
                </div>
            </div>

            <div className="mt-6 border-t border-border pt-6">
                <h3 className="font-semibold text-foreground">Your estimate is ready</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                    Enter a work email to reveal it. We&apos;ll send a copy to your inbox so you can come back to it.
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <div className="flex-1">
                        <Label htmlFor="estimate-email" className="sr-only">
                            Work email
                        </Label>
                        <Input
                            id="estimate-email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            placeholder="you@company.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") handleSubmit()
                            }}
                            aria-describedby={error ? "estimate-email-error" : undefined}
                            aria-invalid={error ? true : undefined}
                            disabled={submitting}
                        />
                    </div>
                    <Button type="button" onClick={handleSubmit} disabled={submitting} className="sm:w-auto">
                        {submitting ? "Sending…" : "Reveal my estimate"}
                        <ArrowRight strokeWidth={1.5} className={cn("ml-2 size-4", submitting && "hidden")} aria-hidden />
                    </Button>
                </div>
                {error ? (
                    <p id="estimate-email-error" className="mt-2 text-xs text-destructive">
                        {error}
                    </p>
                ) : null}
            </div>
        </div>
    )
}