// app/not-found.tsx
import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight, Compass, Home, Mail, Search, Wrench } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NotFoundMotion } from "@/components/shared/NotFoundMotion"

export const metadata: Metadata = {
    title: "Page not found",
    description:
        "This page took a wrong turn. It might have moved, or maybe never existed.",
    robots: { index: false, follow: true },
}

const QUICK_LINKS = [
    {
        href: "/",
        title: "Homepage",
        description: "Start at the front door.",
        icon: Home,
    },
    {
        href: "/services",
        title: "Services",
        description: "See what we build.",
        icon: Wrench,
    },
    {
        href: "/contact",
        title: "Contact",
        description: "Send us a quick note.",
        icon: Mail,
    },
] as const

export default function NotFound(): React.ReactElement {
    return (
        <div className="flex min-h-[calc(100vh-200px)] items-center justify-center px-4 py-16 sm:py-24">
            <NotFoundMotion>
                <div className="mx-auto max-w-2xl text-center">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3 py-1 text-overline text-muted-foreground">
                        <Compass
                            aria-hidden="true"
                            className="h-3.5 w-3.5"
                            strokeWidth={1.5}
                        />
                        <span>Lost page</span>
                    </div>
                    <h1 className="font-display text-7xl tracking-tight text-foreground sm:text-8xl md:text-9xl">
                        404
                        <span className="text-accent">.</span>
                    </h1>
                    <p className="mt-6 text-xl font-semibold text-foreground sm:text-2xl">
                        This page took a wrong turn.
                    </p>
                    <p className="mt-3 text-base text-muted-foreground sm:text-lg">
                        It might have moved, or maybe never existed. Either way — here are
                        some good places to go:
                    </p>

                    <div className="mt-10 grid gap-3 sm:grid-cols-3">
                        {QUICK_LINKS.map(({ href, title, description, icon: Icon }) => (
                            <Link
                                key={href}
                                href={href}
                                className="group flex flex-col items-center rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-accent/40 hover:bg-muted/30 focus-visible:border-accent"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted/60">
                                    <Icon
                                        aria-hidden="true"
                                        className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-accent"
                                        strokeWidth={1.5}
                                    />
                                </div>
                                <h2 className="mt-4 font-semibold text-foreground">{title}</h2>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {description}
                                </p>
                            </Link>
                        ))}
                    </div>

                    <form
                        action="https://www.google.com/search"
                        method="get"
                        target="_blank"
                        rel="noopener"
                        className="mt-12 flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center"
                    >
                        <input type="hidden" name="q" value="site:madbrain.dev" />
                        <div className="flex flex-1 items-center gap-2 px-2">
                            <Search
                                aria-hidden="true"
                                className="h-4 w-4 text-muted-foreground"
                                strokeWidth={1.5}
                            />
                            <label htmlFor="not-found-search" className="sr-only">
                                Search madbrain.dev
                            </label>
                            <input
                                id="not-found-search"
                                name="q"
                                type="search"
                                placeholder="Looking for something specific?"
                                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                                required
                                minLength={2}
                            />
                        </div>
                        <Button type="submit" size="sm" className="shrink-0">
                            Search
                            <ArrowRight
                                aria-hidden="true"
                                className="ml-1 h-4 w-4"
                                strokeWidth={1.5}
                            />
                        </Button>
                    </form>
                </div>
            </NotFoundMotion>
        </div>
    )
}
