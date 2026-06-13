// components/blog/CategorySidebar.tsx

import Link from "next/link"

import { cn } from "@/lib/utils"
import { getCategoriesWithCounts } from "@/lib/mdx"
import type { BlogCategorySlug } from "@/content/categories"

type CategorySidebarProps = {
    currentCategory: BlogCategorySlug
}

export default async function CategorySidebar({
    currentCategory,
}: CategorySidebarProps): Promise<React.JSX.Element> {
    const categories = await getCategoriesWithCounts()

    return (
        <aside aria-label="Blog categories" className="lg:sticky lg:top-24">
            <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Categories
            </h2>
            <ul className="mt-4 space-y-1">
                {categories.map((category) => {
                    const isCurrent = category.slug === currentCategory
                    return (
                        <li key={category.slug}>
                            <Link
                                href={`/blog?category=${category.slug}`}
                                aria-current={isCurrent ? "true" : undefined}
                                className={cn(
                                    "flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                                    isCurrent
                                        ? "bg-accent/10 font-medium text-accent"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                                )}
                            >
                                <span>{category.label}</span>
                                <span
                                    className={cn(
                                        "font-mono text-xs tabular-nums",
                                        isCurrent ? "text-accent" : "text-muted-foreground/70",
                                    )}
                                >
                                    {category.postCount ?? 0}
                                </span>
                            </Link>
                        </li>
                    )
                })}
            </ul>
            <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
                Practical writing on databases, dashboards, SaaS, and the work of
                shipping software.{" "}
                <Link
                    href="/blog"
                    className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                    Browse all posts
                </Link>
            </p>
        </aside>
    )
}