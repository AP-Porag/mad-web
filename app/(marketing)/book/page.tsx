// app/(marketing)/book/page.tsx
import type { Metadata } from "next"

import { Clock, Mail, ShieldCheck, Video } from "lucide-react"

import { BookingCalendarLoader } from "@/components/booking/BookingCalendarLoader"
import { BookingSetupNotice } from "@/components/booking/BookingSetupNotice"
import { DetectedTimezone } from "@/components/booking/DetectedTimezone"
import { JsonLd } from "@/components/shared/JsonLd"
import { BOOKING_CONFIG } from "@/content/bookingConfig"
import { getBookingMode } from "@/lib/booking/availability"
import { buildBreadcrumbJsonLd, buildMetadata, buildOrganizationJsonLd } from "@/lib/seo"
import { SITE } from "@/lib/site"

type BookPageProps = {
    searchParams: Promise<{ from?: string | string[] }>
}

const DESCRIPTION =
    "Book a free 15-minute call with Mad Brain. No sales pitch — we'll talk about what you're building and figure out if we're a fit."

const COVERED = [
    { title: "Where things stand", body: "What you're building, what's working, and where it's stuck." },
    { title: "Fit, honestly", body: "Whether our team is right for the job. If not, we'll say so." },
    { title: "Scope and timing", body: "A rough read on effort, stack, and realistic timelines." },
    { title: "A clear next step", body: "You leave with a next step, even if it isn't with us." },
] as const

export async function generateMetadata(): Promise<Metadata> {
    // ogImage omitted on purpose → default OG image. Add ogImage once /og/og-book.webp exists.
    return buildMetadata({
        title: "Book a 15-min call",
        description: DESCRIPTION,
        path: "/book",
    })
}

export default async function BookPage({ searchParams }: BookPageProps): Promise<React.JSX.Element> {
    const params = await searchParams
    const fromParam = Array.isArray(params.from) ? params.from[0] : params.from
    const estimateToken = fromParam && fromParam.length <= 128 ? fromParam : undefined
    const mode = getBookingMode()

    const contactPageJsonLd = {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Book a 15-minute call — Mad Brain",
        description: DESCRIPTION,
        url: `${SITE.url}/book`,
        isPartOf: { "@type": "WebSite", name: "Mad Brain", url: SITE.url },
    }

    const breadcrumbJsonLd = buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Book a call", path: "/book" },
    ])

    return (
        <>
            <JsonLd id="book-contactpage-jsonld" data={contactPageJsonLd} />
            <JsonLd id="book-organization-jsonld" data={buildOrganizationJsonLd()} />
            <JsonLd id="book-breadcrumb-jsonld" data={breadcrumbJsonLd} />

            <section aria-labelledby="book-heading" className="border-b border-border">
                <div className="mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6 sm:pt-20 sm:pb-12 lg:px-8">
                    <p className="text-xs font-medium uppercase tracking-wider text-accent">Book a call</p>
                    <h1
                        id="book-heading"
                        className="mt-3 font-mono text-4xl font-semibold tracking-[-0.02em] text-foreground sm:text-5xl"
                    >
                        Book a 15-minute call<span className="text-accent">.</span>
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                        No sales pitch. We&apos;ll talk about what you&apos;re building and figure out if we&apos;re a fit.
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Call details">
                        <Chip icon={<Clock className="size-3.5" strokeWidth={1.5} aria-hidden="true" />}>
                            {BOOKING_CONFIG.slotDurationMinutes} minutes
                        </Chip>
                        <Chip icon={<Video className="size-3.5" strokeWidth={1.5} aria-hidden="true" />}>
                            {BOOKING_CONFIG.meetingPlatform}
                        </Chip>
                        <Chip icon={<ShieldCheck className="size-3.5" strokeWidth={1.5} aria-hidden="true" />}>
                            Free, no obligation
                        </Chip>
                    </ul>
                </div>
            </section>

            <section aria-label="Booking" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-14">
                    <aside className="order-last space-y-8 lg:order-first" aria-label="What to expect">
                        <div>
                            <h2 className="text-base font-semibold text-foreground">What we&apos;ll cover</h2>
                            <ol className="mt-5 space-y-5">
                                {COVERED.map((item, index) => (
                                    <li key={item.title} className="flex gap-4">
                                        <span className="font-mono text-sm font-semibold text-accent tabular-nums">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <div>
                                            <p className="text-sm font-semibold text-foreground">{item.title}</p>
                                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className="rounded-xl border border-border bg-card p-4">
                            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Your timezone</p>
                            <DetectedTimezone />
                        </div>

                        <div className="rounded-xl border border-border p-4">
                            <p className="text-sm font-semibold text-foreground">No time that works?</p>
                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                Send a couple of options and we&apos;ll make it work.
                            </p>
                            <a
                                href={`mailto:${BOOKING_CONFIG.hostEmail}?subject=${encodeURIComponent("Call request")}`}
                                className="mt-3 inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                            >
                                <Mail className="size-4" strokeWidth={1.5} aria-hidden="true" />
                                {BOOKING_CONFIG.hostEmail}
                            </a>
                        </div>
                    </aside>

                    <div>
                        {mode === "unavailable" ? (
                            <BookingSetupNotice email={BOOKING_CONFIG.hostEmail} />
                        ) : (
                            <BookingCalendarLoader
                                daysOut={BOOKING_CONFIG.daysOut}
                                durationMinutes={BOOKING_CONFIG.slotDurationMinutes}
                                meetingPlatform={BOOKING_CONFIG.meetingPlatform}
                                hostTimezoneLabel={BOOKING_CONFIG.timezoneLabel}
                                contactEmail={BOOKING_CONFIG.hostEmail}
                                source={estimateToken ? "estimator_email" : "direct"}
                                estimateToken={estimateToken}
                            />
                        )}
                    </div>
                </div>
            </section>
        </>
    )
}

type ChipProps = {
    icon: React.ReactNode
    children: React.ReactNode
}

function Chip({ icon, children }: ChipProps): React.JSX.Element {
    return (
        <li className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
            {icon}
            {children}
        </li>
    )
}