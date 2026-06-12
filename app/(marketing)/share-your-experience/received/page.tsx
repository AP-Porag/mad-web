// app/(marketing)/share-your-experience/received/page.tsx
import type { Metadata } from "next"
import Link from "next/link"

import { CheckCircle2 } from "lucide-react"

import { buildMetadata } from "@/lib/seo"

import { Button } from "@/components/ui/button"

export function generateMetadata(): Metadata {
    return buildMetadata({
        title: "Thank you",
        description: "Thanks for sharing your experience with Mad Brain.",
        path: "/share-your-experience/received",
        ogImage: "/og/og-testimonial.webp",
        noindex: true,
    })
}

export default function ReceivedPage(): React.ReactElement {
    return (
        <main className="mx-auto flex min-h-[60vh] w-full max-w-lg flex-col items-center justify-center px-5 py-20 text-center sm:px-6">
            <span className="flex size-14 items-center justify-center rounded-xl border border-border bg-card">
                <CheckCircle2 className="size-7 text-accent" strokeWidth={1.5} />
            </span>
            <h1 className="mt-6 font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Thank you<span className="text-accent">.</span>
            </h1>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-muted-foreground">
                We got your words. A team member reviews each note before it goes live,
                usually within a day or two. We appreciate you taking the time.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                    <Link href="/">Back to homepage</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/work">See the work</Link>
                </Button>
            </div>
        </main>
    )
}