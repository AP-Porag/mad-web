// app/(marketing)/book/[token]/page.tsx
import type { Metadata } from "next"

import { Clock } from "lucide-react"

import BookingCalendar from "@/components/booking/BookingCalendar"
import { getEstimatesCollection, isDbConfigured } from "@/lib/mongodb"
import { SITE } from "@/lib/site"

type EstimateRecord = {
    _id?: { toString(): string }
    token?: string
    name?: string
    email?: string
    service?: string
    rangeLow?: number
    rangeHigh?: number
}

type TokenPageProps = {
    params: Promise<{ token: string }>
}

async function findEstimate(token: string): Promise<EstimateRecord | null> {
    if (!isDbConfigured()) return null
    try {
        const estimates = await getEstimatesCollection()
        const doc = (await estimates.findOne({ token })) as EstimateRecord | null
        return doc
    } catch (err) {
        console.error("[book/token] estimate lookup failed:", err)
        return null
    }
}

export function generateMetadata(): Metadata {
    return {
        title: "Book your call",
        description: "Pick a time for your call with Mad Brain.",
        robots: { index: false, follow: false },
    }
}

export default async function TokenBookingPage({
    params,
}: TokenPageProps): Promise<React.ReactElement> {
    const { token } = await params
    const estimate = await findEstimate(token)

    const firstName = estimate?.name?.split(" ")[0]
    const service = estimate?.service
    const hasRange =
        typeof estimate?.rangeLow === "number" && typeof estimate?.rangeHigh === "number"

    return (
        <main>
            <section
                className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
                aria-labelledby="token-book-heading"
            >
                <header className="max-w-2xl">
                    <p className="mb-3 text-xs font-medium uppercase tracking-wider text-accent">
                        Your call
                    </p>
                    <h1
                        id="token-book-heading"
                        className="font-mono text-4xl font-semibold tracking-tight sm:text-5xl"
                    >
                        {firstName ? (
                            <>
                                Hi {firstName} — let&apos;s talk about your{" "}
                                {service ? `${service} project` : "project"}
                                <span className="text-accent">.</span>
                            </>
                        ) : (
                            <>
                                Pick a time for your call<span className="text-accent">.</span>
                            </>
                        )}
                    </h1>
                    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                        {hasRange ? (
                            <>
                                We&apos;ve reviewed your estimate
                                {service ? ` for ${service}` : ""} ($
                                {estimate.rangeLow?.toLocaleString()}–$
                                {estimate.rangeHigh?.toLocaleString()}). Grab a slot in the next 7 days and
                                we&apos;ll walk through it together.
                            </>
                        ) : (
                            <>
                                Grab a slot in the next 7 days. 15 minutes, no sales pitch — just a clear
                                conversation about your project.
                            </>
                        )}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        <Clock className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                        15 minutes
                    </span>
                </header>

                <div className="mt-12 max-w-3xl">
                    <BookingCalendar
                        daysOut={7}
                        source="estimator_email"
                        estimateId={estimate?._id?.toString()}
                    />
                </div>
            </section>
        </main>
    )
}
