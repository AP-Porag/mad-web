// /components/consent/CookieConsent.tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { Cookie, Settings2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { useConsent } from '@/lib/consent'
import { cn } from '@/lib/utils'

const FOCUSABLE_SELECTOR =
    'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function CookieConsent() {
    const { state, acceptAll, declineAll, save } = useConsent()
    const [customizing, setCustomizing] = useState(false)
    const [analytics, setAnalytics] = useState(false)
    const [marketing, setMarketing] = useState(false)
    const bannerRef = useRef<HTMLDivElement | null>(null)

    const show = state.hydrated && !state.decided

    // Soft focus trap + escape handling.
    useEffect(() => {
        if (!show) return
        const banner = bannerRef.current
        if (!banner) return

        const previouslyFocused =
            typeof document !== 'undefined' ? (document.activeElement as HTMLElement | null) : null

        const focusTimer = window.setTimeout(() => {
            const focusables = banner.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
            focusables[0]?.focus()
        }, 80)

        const handleKeyDown = (event: KeyboardEvent) => {
            if (!bannerRef.current) return
            if (event.key === 'Escape') {
                event.preventDefault()
                declineAll()
                return
            }
            if (event.key !== 'Tab') return

            const focusables = bannerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
            if (focusables.length === 0) return

            const first = focusables[0]
            const last = focusables[focusables.length - 1]
            const active = document.activeElement

            if (event.shiftKey && active === first) {
                event.preventDefault()
                last.focus()
            } else if (!event.shiftKey && active === last) {
                event.preventDefault()
                first.focus()
            }
        }

        document.addEventListener('keydown', handleKeyDown)

        return () => {
            window.clearTimeout(focusTimer)
            document.removeEventListener('keydown', handleKeyDown)
            previouslyFocused?.focus?.()
        }
    }, [show, declineAll])

    const handleSavePreferences = () => {
        save({ analytics, marketing })
    }

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    key="cookie-consent"
                    ref={bannerRef}
                    role="dialog"
                    aria-modal="false"
                    aria-label="Cookie consent"
                    aria-describedby="cookie-consent-description"
                    initial={{ y: 120, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 120, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className={cn(
                        'fixed inset-x-3 bottom-3 z-50 mx-auto w-auto max-w-2xl',
                        'sm:inset-x-6 sm:bottom-6'
                    )}
                >
                    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
                        <div className="flex flex-col gap-5 p-5 sm:p-6">
                            <div className="flex items-start gap-3">
                                <div
                                    aria-hidden="true"
                                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/40 text-muted-foreground dark:bg-muted/20"
                                >
                                    <Cookie className="h-4 w-4" strokeWidth={1.5} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h2 className="font-display text-base font-semibold tracking-tight text-foreground sm:text-lg">
                                        A quick note on cookies
                                    </h2>
                                    <p
                                        id="cookie-consent-description"
                                        className="mt-1 text-sm leading-relaxed text-muted-foreground"
                                    >
                                        We use cookies to understand how the site is used. You&apos;re in control.<br /> Read our{' '}
                                        <Link
                                            href="/cookies"
                                            className="font-medium text-foreground underline-offset-4 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
                                        >
                                            cookie policy
                                        </Link>
                                        .
                                    </p>
                                </div>
                            </div>

                            <AnimatePresence initial={false}>
                                {customizing && (
                                    <motion.div
                                        key="customize-panel"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.2, ease: 'easeOut' }}
                                        className="overflow-hidden"
                                    >
                                        <div
                                            role="group"
                                            aria-label="Cookie preferences"
                                            className="max-h-[40vh] space-y-3 overflow-y-auto rounded-xl border border-border bg-muted/30 p-4 dark:bg-muted/10"
                                        >
                                            <ToggleRow
                                                id="consent-essential"
                                                label="Essential"
                                                description="Required for the site to function. Always on."
                                                checked
                                                disabled
                                            />
                                            <ToggleRow
                                                id="consent-analytics"
                                                label="Analytics"
                                                description="Anonymous usage data. Helps us see what's working."
                                                checked={analytics}
                                                onCheckedChange={setAnalytics}
                                            />
                                            <ToggleRow
                                                id="consent-marketing"
                                                label="Marketing"
                                                description="None active right now. Reserved for future use."
                                                checked={marketing}
                                                onCheckedChange={setMarketing}
                                            />
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
                                {!customizing ? (
                                    <>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setCustomizing(true)}
                                            className="order-3 gap-1.5 text-muted-foreground hover:text-foreground sm:order-1 sm:mr-auto"
                                        >
                                            <Settings2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                                            Customize
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={declineAll}
                                            className="order-2"
                                        >
                                            Decline non-essential
                                        </Button>
                                        <Button
                                            type="button"
                                            size="sm"
                                            onClick={acceptAll}
                                            className="order-1 bg-accent text-accent-foreground hover:bg-accent/90 focus-visible:ring-accent sm:order-3"
                                        >
                                            Accept all
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setCustomizing(false)}
                                            className="order-3 text-muted-foreground hover:text-foreground sm:order-1 sm:mr-auto"
                                        >
                                            Back
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={handleSavePreferences}
                                            className="order-2"
                                        >
                                            Save preferences
                                        </Button>
                                        <Button
                                            type="button"
                                            size="sm"
                                            onClick={acceptAll}
                                            className="order-1 bg-accent text-accent-foreground hover:bg-accent/90 focus-visible:ring-accent sm:order-3"
                                        >
                                            Accept all
                                        </Button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>
            )
            }
        </AnimatePresence >
    )
}

type ToggleRowProps = {
    id: string
    label: string
    description: string
    checked: boolean
    disabled?: boolean
    onCheckedChange?: (value: boolean) => void
}

function ToggleRow({
    id,
    label,
    description,
    checked,
    disabled,
    onCheckedChange,
}: ToggleRowProps) {
    return (
        <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
                <label htmlFor={id} className="block text-sm font-medium text-foreground">
                    {label}
                </label>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
            </div>
            <Switch
                id={id}
                checked={checked}
                disabled={disabled}
                onCheckedChange={onCheckedChange}
                aria-label={label}
                className="data-[state=checked]:bg-accent"
            />
        </div>
    )
}