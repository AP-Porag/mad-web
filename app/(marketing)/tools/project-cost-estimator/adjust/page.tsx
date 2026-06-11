// app/(marketing)/tools/project-cost-estimator/adjust/page.tsx
import type { Metadata } from "next"
import Link from "next/link"
import { SlidersHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
    title: "Adjust your scope",
    robots: { index: false, follow: false },
}

type AdjustPageProps = {
    searchParams: Promise<{ token?: string }>
}

export default async function AdjustScopePage({ searchParams }: AdjustPageProps): Promise<React.JSX.Element> {
    const { token } = await searchParams
    const subject = encodeURIComponent("Adjust my project scope")
    const body = encodeURIComponent(
        `Hi Mad Brain,\n\nI'd like to adjust the scope of my estimate${token ? ` (ref: ${token})` : ""}.\n\nHere's what I'm thinking:\n\n`,
    )
    const mailto = `mailto:${SITE.contactEmail}?subject=${subject}&body=${body}`

    return (
        <main className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
            <span className="flex size-14 items-center justify-center rounded-full bg-accent/10">
                <SlidersHorizontal strokeWidth={1.5} className="size-7 text-accent" aria-hidden />
            </span>
            <h1 className="mt-6 font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Let&apos;s adjust the scope
                <span className="text-accent">.</span>
            </h1>
            <p className="mt-3 max-w-md text-base leading-7 text-muted-foreground">
                The fastest way to refine your estimate is a short call. Or tell us what you want to change and we&apos;ll send
                an updated range.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                    <Link href={token ? `/book?from=${token}` : "/book"}>Book a 15-min call</Link>
                </Button>
                <Button asChild variant="outline">
                    <a href={mailto}>Email your changes</a>
                </Button>
            </div>
            <p className="mt-6">
                <Link
                    href="/tools/project-cost-estimator"
                    className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                    Or start a fresh estimate
                </Link>
            </p>
        </main>
    )
}