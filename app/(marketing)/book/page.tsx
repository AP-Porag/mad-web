// app/(marketing)/book/page.tsx
import type { Metadata } from "next"

import { Check, Clock, Globe } from "lucide-react"

import BookingCalendar from "@/components/booking/BookingCalendar"
import { JsonLd } from "@/components/shared/JsonLd"
import { buildOrganizationJsonLd } from "@/lib/seo"
import { SITE } from "@/lib/site"

const COVERED: string[] = [
    "What you're building and where it's stuck",
    "Whether our team is the right fit for it",
    "Rough scope, timeline, and the realistic next step",
    "Any technical questions you want a straight answer on",
]

export function generateMetadata(): Metadata {
    const title = "Book a 15-min call"
    const description =
        "Book a free 15-minute call with Mad Brain. No sales pitch — we'll talk about what you're building and figure out if we're a fit."
    return {
        title,
        description,
        alternates: { canonical: `${SITE.url}/book` },
        openGraph: {
            title,
            description,
            type: "website",
            url: `${SITE.url}/book`,
            images: [{ url: "/og/og-book.webp", width: 1200, height: 630, alt: "Mad Brain" }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: ["/og/og-book.webp"],
        },
    }
}

export default function BookPage(): React.ReactElement {
    const contactPageJsonLd = {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Book a 15-minute call — Mad Brain",
        url: `${SITE.url}/book`,
        description:
            "Book a free 15-minute call with Mad Brain, a custom software development studio.",
    }

    return (
        <main>
            <JsonLd id="jsonld-book-contactpage" data={contactPageJsonLd} />
            <JsonLd id="jsonld-book-organization" data={buildOrganizationJsonLd()} />

            <section
                className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
                aria-labelledby="book-heading"
            >
                <header className="max-w-2xl">
                    <p className="mb-3 text-xs font-medium uppercase tracking-wider text-accent">
                        Book a call
                    </p>
                    <h1
                        id="book-heading"
                        className="font-mono text-4xl font-semibold tracking-tight sm:text-5xl"
                    >
                        Book a 15-minute call<span className="text-accent">.</span>
                    </h1>
                    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                        No sales pitch. We&apos;ll talk about what you&apos;re building and figure out
                        if we&apos;re a fit.
                    </p>
                </header>

                <div className="mt-12 grid gap-10 lg:grid-cols-5 lg:gap-14">
                    <aside className="lg:col-span-2" aria-label="What to expect">
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                <Clock className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                                15 minutes
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                <Globe className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                                Video call
                            </span>
                        </div>

                        <h2 className="mt-8 text-base font-semibold">What we&apos;ll cover</h2>
                        <ul className="mt-4 flex flex-col gap-3">
                            {COVERED.map((item) => (
                                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                                    <Check
                                        className="mt-0.5 size-4 shrink-0 text-accent"
                                        strokeWidth={1.5}
                                        aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>

                        <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
                            All times adjust automatically to your timezone. You&apos;ll get a calendar
                            invite by email the moment you book.
                        </p>
                    </aside>

                    <div className="lg:col-span-3">
                        <BookingCalendar />
                    </div>
                </div>
            </section>
        </main>
    )
}