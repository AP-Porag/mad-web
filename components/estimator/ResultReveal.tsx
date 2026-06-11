// components/estimator/ResultReveal.tsx
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "motion/react"
import { CalendarClock, FileText } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SITE } from "@/lib/site"
import { formatPrice, type EstimateResult } from "@/lib/estimator"

type ResultRevealProps = {
    result: EstimateResult
    token: string | null
    serviceTitle: string
}

function useCountUp(target: number, duration = 900): number {
    const [value, setValue] = useState(0)
    useEffect(() => {
        let frame = 0
        const start = performance.now()
        function tick(now: number): void {
            const progress = Math.min(1, (now - start) / duration)
            const eased = 1 - Math.pow(1 - progress, 3)
            setValue(Math.round(target * eased))
            if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(frame)
    }, [target, duration])
    return value
}

export function ResultReveal({ result, token, serviceTitle }: ResultRevealProps): React.JSX.Element {
    const low = useCountUp(result.priceLow)
    const high = useCountUp(result.priceHigh)

    const proposalSubject = encodeURIComponent(`Written proposal request — ${serviceTitle}`)
    const proposalBody = encodeURIComponent(
        `Hi Mad Brain,\n\nI used the estimator for a ${serviceTitle} project and got a range of ${formatPrice(result.priceLow)}–${formatPrice(result.priceHigh)}.\n\nI'd like a written proposal. Here's a bit more about what I'm building:\n\n`,
    )
    const mailto = `mailto:${SITE.contactEmail}?subject=${proposalSubject}&body=${proposalBody}`
    const bookHref = token ? `/book?from=${token}` : "/book"

    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="rounded-xl border border-border bg-background p-6 sm:p-8"
        >
            <p className="text-xs uppercase tracking-wider text-accent">Estimated range</p>
            <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {formatPrice(low)} – {formatPrice(high)}
            </p>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                className="mt-3 text-sm text-muted-foreground"
            >
                Estimated timeline: {result.timelineWeeksLow}–{result.timelineWeeksHigh} weeks
            </motion.p>

            <p className="mt-5 max-w-xl text-sm leading-6 text-muted-foreground">
                This is a starting range based on what you told us. The final number depends on what we discover
                during a short scoping call.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                    <Link href={bookHref}>
                        <CalendarClock strokeWidth={1.5} className="mr-2 size-4" aria-hidden />
                        Book a 15-min call
                    </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                    <a href={mailto}>
                        <FileText strokeWidth={1.5} className="mr-2 size-4" aria-hidden />
                        Send me a written proposal
                    </a>
                </Button>
            </div>
        </motion.div>
    )
}