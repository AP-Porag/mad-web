// components/consent/CookieConsent.tsx
"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Cookie, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useConsentContext } from "@/components/consent/ConsentProvider"
import { cn } from "@/lib/utils"

export function CookieConsent(): React.ReactElement | null {
    const { decision, accept, decline } = useConsentContext()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null
    if (decision.decided) return null

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                role="dialog"
                aria-labelledby="consent-title"
                aria-describedby="consent-description"
                className={cn(
                    "fixed inset-x-4 bottom-4 z-40 mx-auto max-w-2xl rounded-xl border border-border bg-card p-5 shadow-lg",
                    "sm:inset-x-auto sm:right-4 sm:left-4 sm:mx-auto",
                )}
            >
                <div className="flex items-start gap-4">
                    <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted/60 sm:flex">
                        <Cookie
                            aria-hidden="true"
                            className="h-5 w-5 text-muted-foreground"
                            strokeWidth={1.5}
                        />
                    </div>
                    <div className="flex-1">
                        <h2
                            id="consent-title"
                            className="text-sm font-semibold text-foreground"
                        >
                            We use cookies for analytics.
                        </h2>
                        <p
                            id="consent-description"
                            className="mt-1 text-sm text-muted-foreground"
                        >
                            Anonymous traffic data helps us improve the site. No tracking
                            runs until you accept. See our{" "}
                            <Link
                                href="/cookies"
                                className="font-medium text-foreground underline underline-offset-2 hover:text-accent"
                            >
                                cookie policy
                            </Link>
                            .
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                            <Button
                                type="button"
                                size="sm"
                                onClick={accept}
                                className="min-w-[100px]"
                            >
                                Accept
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={decline}
                                className="min-w-[100px]"
                            >
                                Decline
                            </Button>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={decline}
                        aria-label="Dismiss cookie banner"
                        className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                </div>
            </motion.div>
        </AnimatePresence>
    )
}
