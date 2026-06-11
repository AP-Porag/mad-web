// app/(marketing)/tools/project-cost-estimator/sent/page.tsx
import type { Metadata } from "next"
import Link from "next/link"
import { MailCheck } from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
    title: "Estimate sent",
    robots: { index: false, follow: false },
}

export default function EstimateSentPage(): React.JSX.Element {
    return (
        <main className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
            <span className="flex size-14 items-center justify-center rounded-full bg-accent/10">
                <MailCheck strokeWidth={1.5} className="size-7 text-accent" aria-hidden />
            </span>
            <h1 className="mt-6 font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Your estimate is on its way
                <span className="text-accent">.</span>
            </h1>
            <p className="mt-3 max-w-md text-base leading-7 text-muted-foreground">
                Check your inbox for the full range and timeline. If you don&apos;t see it in a few minutes, look in your spam
                folder.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                    <Link href="/book">Book a 15-min call</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/tools/project-cost-estimator">Run it again</Link>
                </Button>
            </div>
        </main>
    )
}