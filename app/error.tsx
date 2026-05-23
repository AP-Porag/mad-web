// app/error.tsx
"use client"

import { useEffect } from "react"
import Link from "next/link"
import { motion } from "motion/react"
import { AlertTriangle, ArrowRight, Home, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"

type ErrorProps = {
    readonly error: Error & { digest?: string }
    readonly reset: () => void
}

export default function GlobalError({
                                        error,
                                        reset,
                                    }: ErrorProps): React.ReactElement {
    useEffect(() => {
        if (error.digest) {
            console.error("[error-boundary] digest:", error.digest)
        } else {
            console.error("[error-boundary]", error)
        }
    }, [error])

    return (
        <div className="flex min-h-[calc(100vh-200px)] items-center justify-center px-4 py-16 sm:py-24">
            <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="mx-auto max-w-2xl text-center"
            >
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3 py-1 text-overline text-muted-foreground">
                    <AlertTriangle
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-accent"
                        strokeWidth={1.5}
                    />
                    <span>Something broke</span>
                </div>
                <h1 className="font-display text-5xl tracking-tight text-foreground sm:text-6xl">
                    Bad news
                    <span className="text-accent">.</span>
                </h1>
                <p className="mt-6 text-xl font-semibold text-foreground">
                    Something broke on our side.
                </p>
                <p className="mt-3 text-base text-muted-foreground">
                    We&apos;re already looking into it. Try again, or head back home and we&apos;ll
                    have it sorted shortly.
                </p>

                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Button
                        type="button"
                        size="lg"
                        onClick={() => reset()}
                        className="w-full sm:w-auto"
                    >
                        <RotateCcw
                            aria-hidden="true"
                            className="mr-2 h-4 w-4"
                            strokeWidth={1.5}
                        />
                        Try again
                    </Button>
                    <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="w-full sm:w-auto"
                    >
                        <Link href="/">
                            <Home
                                aria-hidden="true"
                                className="mr-2 h-4 w-4"
                                strokeWidth={1.5}
                            />
                            Go to homepage
                            <ArrowRight
                                aria-hidden="true"
                                className="ml-1 h-4 w-4"
                                strokeWidth={1.5}
                            />
                        </Link>
                    </Button>
                </div>

                {error.digest && (
                    <p className="mt-10 text-xs text-muted-foreground">
                        Error reference:{" "}
                        <code className="rounded bg-muted/60 px-1.5 py-0.5 font-mono">
                            {error.digest}
                        </code>
                    </p>
                )}
            </motion.div>
        </div>
    )
}
