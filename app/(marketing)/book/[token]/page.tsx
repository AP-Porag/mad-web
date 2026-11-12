// app/(marketing)/book/[token]/page.tsx
import type { Metadata } from "next"

import { Clock, Video } from "lucide-react"

import { BookingCalendarLoader } from "@/components/booking/BookingCalendarLoader"
import { BookingSetupNotice } from "@/components/booking/BookingSetupNotice"
import { BOOKING_CONFIG } from "@/content/bookingConfig"
import { getServiceBySlug } from "@/content/services"
import { getBookingMode } from "@/lib/booking/availability"
import { getDb, isDbConfigured } from "@/lib/mongodb"
import { buildMetadata } from "@/lib/seo"

type TokenPageProps = {
    params: Promise<{ token: string }>
}

function readString(source: unknown, key: string): string | null {
    if (typeof source !== "object" || source === null) return null
    const value = (source as { [field: string]: unknown })[key]
    return typeof value === "string" && value.length > 0 ? value : null
}

async function getServiceTitleForToken(token: string): Promise<string | null> {
    if (!isDbConfigured() || token.length > 128) return null
    try {
        const db = await getDb()
        const doc: unknown = await db?.collection("estimates").findOne({ token })
        const answers: unknown = typeof doc === "object" && doc !== null ? (doc as { answers?: unknown }).answers : null
        const slug = readString(answers, "service")
        return slug ? getServiceBySlug(slug)?.title ?? null : null
    } catch (error) {
        console.error("[book/token] estimate lookup failed:", error)
        return null
    }
}

export async function generateMetadata({ params }: TokenPageProps): Promise<Metadata> {
    const { token } = await params
    return buildMetadata({
        title: "Book your call",
        description: "Pick a time for your call with Mad Brain.",
        path: `/book/${token}`,
        noindex: true,
    })
}

export default async function TokenBookingPage({ params }: TokenPageProps): Promise<React.JSX.Element> {
    const { token } = await params
    const serviceTitle = await getServiceTitleForToken(token)
    const mode = getBookingMode()

    return (
        <section aria-labelledby="token-book-heading" className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <p className="text-xs font-medium uppercase tracking-wider text-accent">Your estimate call</p>
            <h1
                id="token-book-heading"
                className="mt-3 font-mono text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl"
            >
                {serviceTitle ? (
                    <>
                        Let&apos;s talk about your {serviceTitle.toLowerCase()} project<span className="text-accent">.</span>
                    </>
                ) : (
                    <>
                        Pick a time for your call<span className="text-accent">.</span>
                    </>
                )}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                We&apos;ve seen your estimate. Grab a slot in the next 7 days and we&apos;ll walk through scope,
                timeline, and anything the number didn&apos;t capture.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Call details">
                <li className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
                    <Clock className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                    {BOOKING_CONFIG.slotDurationMinutes} minutes
                </li>
                <li className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
                    <Video className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                    {BOOKING_CONFIG.meetingPlatform}
                </li>
            </ul>

            <div className="mt-10">
                {mode === "unavailable" ? (
                    <BookingSetupNotice email={BOOKING_CONFIG.hostEmail} />
                ) : (
                    <BookingCalendarLoader
                        daysOut={7}
                        durationMinutes={BOOKING_CONFIG.slotDurationMinutes}
                        meetingPlatform={BOOKING_CONFIG.meetingPlatform}
                        hostTimezoneLabel={BOOKING_CONFIG.timezoneLabel}
                        contactEmail={BOOKING_CONFIG.hostEmail}
                        source="estimator_email"
                        estimateToken={token}
                    />
                )}
            </div>
        </section>
    )
}