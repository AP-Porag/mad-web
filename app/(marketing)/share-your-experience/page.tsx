// app/(marketing)/share-your-experience/page.tsx
import type { Metadata } from "next"

import { SERVICES } from "@/content/services"
import { buildMetadata } from "@/lib/seo"

import { TestimonialForm } from "@/components/testimonial/TestimonialForm"

export function generateMetadata(): Metadata {
    return buildMetadata({
        title: "Share your experience",
        description: "Tell other founders what working with us was like.",
        path: "/share-your-experience",
        ogImage: "/og/og-testimonial.webp",
        noindex: true,
    })
}

const PROJECT_TYPES: { value: string; label: string }[] = SERVICES.map((s) => ({
    value: s.slug,
    label: s.title,
}))

export default function ShareYourExperiencePage(): React.ReactElement {
    return (
        <main className="mx-auto w-full max-w-2xl px-5 py-16 sm:px-6 sm:py-24">
            <header className="mb-10">
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                    Your words
                </p>
                <h1 className="mt-3 font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    Share your experience<span className="text-accent">.</span>
                </h1>
                <p className="mt-4 max-w-prose text-base leading-relaxed text-muted-foreground">
                    If we built something for you, a few honest sentences help other teams
                    decide. It takes about two minutes. You control exactly how your name
                    appears.
                </p>
            </header>

            <TestimonialForm projectTypes={PROJECT_TYPES} />
        </main>
    )
}