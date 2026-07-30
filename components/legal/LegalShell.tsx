// components/legal/LegalShell.tsx
// NOTE: The legal pages built on this shell contain placeholder, real-feeling content.
// Have a qualified lawyer review all legal copy before production launch.

import type { ReactNode } from "react"
import { CalendarDays } from "lucide-react"
import { format, parseISO } from "date-fns"

import { cn } from "@/lib/utils"

type LegalShellProps = {
    title: string
    description?: string
    lastUpdated: string // ISO date, e.g. "2026-06-09"
    children: ReactNode
}

export function LegalShell({
                               title,
                               description,
                               lastUpdated,
                               children,
                           }: LegalShellProps): React.JSX.Element {
    const formattedDate = format(parseISO(lastUpdated), "MMMM d, yyyy")

    return (
        <article className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-6 sm:py-20 lg:py-24">
            <header className="mb-10 border-b border-border pb-8 sm:mb-12">
                <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Legal
                </p>
                <h1 className="font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    {title}
                    <span className="text-accent">.</span>
                </h1>
                {description ? (
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                        {description}
                    </p>
                ) : null}
                <p className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    <CalendarDays
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="h-4 w-4"
                    />
                    Last updated {formattedDate}
                </p>
            </header>

            <div
                className={cn(
                    "prose prose-neutral max-w-none dark:prose-invert",
                    "prose-headings:font-semibold prose-headings:text-foreground prose-headings:scroll-mt-24",
                    "prose-h2:mt-12 prose-h2:text-2xl prose-h3:mt-8 prose-h3:text-lg",
                    "prose-p:leading-relaxed prose-p:text-foreground/90",
                    "prose-li:text-foreground/90 prose-strong:text-foreground",
                    "prose-a:font-medium prose-a:text-accent prose-a:no-underline hover:prose-a:underline",
                )}
            >
                {children}
            </div>
        </article>
    )
}
