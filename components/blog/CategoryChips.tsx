// /components/blog/CategoryChips.tsx
import Link from "next/link"

import { cn } from "@/lib/utils"

export type CategoryChip = {
    slug: string
    label: string
    count: number
}

type CategoryChipsProps = {
    chips: CategoryChip[]
    activeSlug?: string
    basePath?: string
    className?: string
}

export function CategoryChips({
    chips,
    activeSlug,
    basePath = "/blog",
    className,
}: CategoryChipsProps) {
    const isAll = !activeSlug || activeSlug === "all"

    return (
        <nav
            aria-label="Filter posts by category"
            className={cn("flex flex-wrap gap-2", className)}
        >
            <Link
                href={basePath}
                aria-current={isAll ? "page" : undefined}
                className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                    isAll
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-accent/60 hover:text-foreground"
                )}
            >
                All
            </Link>
            {chips.map((chip) => {
                const isActive = chip.slug === activeSlug
                return (
                    <Link
                        key={chip.slug}
                        href={`${basePath}?category=${chip.slug}`}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                            isActive
                                ? "border-accent bg-accent text-accent-foreground"
                                : "border-border bg-background text-muted-foreground hover:border-accent/60 hover:text-foreground"
                        )}
                    >
                        {chip.label}
                        <span
                            className={cn(
                                "rounded-full px-1.5 py-0.5 text-[10px] font-normal",
                                isActive
                                    ? "bg-accent-foreground/20 text-accent-foreground"
                                    : "bg-muted text-muted-foreground"
                            )}
                        >
                            {chip.count}
                        </span>
                    </Link>
                )
            })}
        </nav>
    )
}