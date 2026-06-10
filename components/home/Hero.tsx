// components/home/Hero.tsx
"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type StatBlockProps = {
    label: string
    value: string
    trend: string
}

type RowItem = {
    label: string
    meta: string
}

const BAR_HEIGHTS: string[] = [
    "h-6",
    "h-10",
    "h-8",
    "h-14",
    "h-10",
    "h-16",
    "h-12",
    "h-20",
    "h-14",
    "h-20",
    "h-16",
    "h-24",
]

const ROWS: RowItem[] = [
    { label: "Inventory sync complete", meta: "2 min ago" },
    { label: "Q4 export generated", meta: "14 min ago" },
    { label: "Webhook delivered · 200", meta: "29 min ago" },
]

export function Hero(): React.JSX.Element {
    return (
        <section
            aria-labelledby="hero-heading"
            className="relative isolate overflow-hidden border-b border-border"
        >
            {/* Subtle radial gradient mesh — used ONCE on the hero only per brand guidelines */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_85%_15%,color-mix(in_oklch,var(--color-accent)_14%,transparent),transparent_60%)]"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_45%_at_5%_90%,color-mix(in_oklch,var(--color-foreground)_5%,transparent),transparent_55%)]"
            />

            <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8 lg:py-28">
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="flex flex-col justify-center"
                >
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                        Custom software development studio
                    </p>

                    <h1
                        id="hero-heading"
                        className="mt-5 font-mono text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]"
                    >
                        Custom software development for serious teams
                        <span className="text-accent">.</span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg sm:leading-relaxed">
                        Mad Brain is a focused studio of senior developers shipping custom
                        databases, dashboards, and SaaS products across full-stack, AI, and
                        infrastructure. 100+ projects across 15+ countries.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                        <Button
                            asChild
                            size="lg"
                            className="bg-accent text-accent-foreground hover:bg-accent/90 focus-visible:ring-accent"
                        >
                            <Link href="/tools/project-cost-estimator">
                                Get an estimate
                                <ArrowRight
                                    className="ml-1 size-4"
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                />
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline">
                            <Link href="/work">See our work</Link>
                        </Button>
                    </div>

                    <p className="mt-6 text-xs text-muted-foreground">
                        Free 15-minute discovery call. Scoped estimate within 24 hours.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                    className="relative flex items-center justify-center"
                >
                    <HeroMockup />
                </motion.div>
            </div>
        </section>
    )
}

function HeroMockup(): React.JSX.Element {
    return (
        <div className="relative w-full max-w-2xl">
            {/* Decorative orange accent geometry behind the mockup */}
            <div
                aria-hidden="true"
                className="absolute -right-4 -top-6 size-24 rounded-2xl bg-accent/10 sm:-right-6 sm:size-32"
            />
            <div
                aria-hidden="true"
                className="absolute -bottom-6 -left-4 size-20 rounded-full border-2 border-accent/25 sm:-left-6 sm:size-28"
            />
            <div
                aria-hidden="true"
                className="absolute -bottom-4 right-12 size-3 rounded-full bg-accent"
            />

            {/* Browser-style mockup */}
            <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-black/5 dark:shadow-black/40">
                {/* Title bar */}
                <div className="flex items-center gap-2 border-b border-border bg-muted/60 px-4 py-3">
                    <div className="flex gap-1.5" aria-hidden="true">
                        <span className="size-2.5 rounded-full bg-muted-foreground/35" />
                        <span className="size-2.5 rounded-full bg-muted-foreground/35" />
                        <span className="size-2.5 rounded-full bg-muted-foreground/35" />
                    </div>
                    <div className="ml-3 flex-1">
                        <div className="rounded-md bg-background px-3 py-1 text-[10px] font-medium tracking-wider text-muted-foreground sm:text-xs">
                            dashboard.client.app
                        </div>
                    </div>
                </div>

                <div className="space-y-4 p-4 sm:p-5">
                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                        <StatBlock label="Revenue" value="$148k" trend="+12%" />
                        <StatBlock label="Active users" value="2,847" trend="+5%" />
                        <StatBlock label="Tasks shipped" value="319" trend="+8%" />
                    </div>

                    <div className="rounded-lg border border-border bg-background p-4">
                        <div className="mb-3 flex items-center justify-between">
                            <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                                Weekly throughput
                            </p>
                            <p className="font-mono text-xs font-medium text-foreground">
                                12w
                            </p>
                        </div>
                        <div className="flex h-24 items-end gap-1.5">
                            {BAR_HEIGHTS.map((heightClass, i) => (
                                <div
                                    key={i}
                                    aria-hidden="true"
                                    className={cn(
                                        "flex-1 rounded-sm",
                                        i === BAR_HEIGHTS.length - 1
                                            ? "bg-accent"
                                            : i % 3 === 2
                                                ? "bg-accent/70"
                                                : "bg-muted-foreground/25",
                                        heightClass,
                                    )}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        {ROWS.map((row, i) => (
                            <div
                                key={i}
                                className="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2"
                            >
                                <div className="flex items-center gap-2">
                                    <span
                                        aria-hidden="true"
                                        className="size-1.5 rounded-full bg-accent"
                                    />
                                    <span className="text-xs font-medium text-foreground">
                                        {row.label}
                                    </span>
                                </div>
                                <span className="font-mono text-[10px] text-muted-foreground sm:text-xs">
                                    {row.meta}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

function StatBlock({ label, value, trend }: StatBlockProps): React.JSX.Element {
    return (
        <div className="rounded-lg border border-border bg-background p-2.5 sm:p-3">
            <p className="text-[9px] font-medium uppercase tracking-wider text-muted-foreground sm:text-[10px]">
                {label}
            </p>
            <p className="mt-1 font-mono text-base font-semibold text-foreground sm:text-lg">
                {value}
            </p>
            <p className="mt-0.5 font-mono text-[10px] font-medium text-accent">
                {trend}
            </p>
        </div>
    )
}