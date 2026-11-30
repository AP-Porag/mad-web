// /app/(marketing)/blog/page.tsx
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { CategoryChips, type CategoryChip } from "@/components/blog/CategoryChips"
import { BlogCard } from "@/components/shared/BlogCard"
import { JsonLd } from "@/components/shared/JsonLd"
import { Button } from "@/components/ui/button"
import { getAllBlogPosts } from "@/lib/mdx"
import {
    buildBreadcrumbJsonLd,
    buildOrganizationJsonLd,
} from "@/lib/seo"
import { SITE } from "@/lib/site"

const CATEGORY_LABELS: Record<string, string> = {
    "services-related": "Services & How-Tos",
    "research-data": "Research & Data",
    "tutorials-guides": "Tutorials & Guides",
    "industry-insights": "Industry Insights",
    "behind-the-build": "Behind the Build",
}

type BlogPageProps = {
    searchParams: Promise<{ category?: string }>
}

export async function generateMetadata({
    searchParams,
}: BlogPageProps): Promise<Metadata> {
    const { category } = await searchParams
    const categoryLabel = category ? CATEGORY_LABELS[category] : undefined
    const title = categoryLabel ? `${categoryLabel} — Insights` : "Insights"
    const description = categoryLabel
        ? `${categoryLabel} from Mad Brain. Practical writing on databases, dashboards, SaaS, and the work of shipping software.`
        : "Practical writing on databases, dashboards, SaaS, and the work of shipping software. From the senior team at Mad Brain."

    return {
        title,
        description,
        alternates: {
            canonical: `${SITE.url}/blog`,
        },
        openGraph: {
            type: "website",
            url: `${SITE.url}/blog`,
            title: `${title} — Mad Brain`,
            description,
            siteName: "Mad Brain",
            images: [
                {
                    url: "/og/og-blog.webp",
                    width: 1200,
                    height: 630,
                    alt: "Mad Brain insights",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: `${title} — Mad Brain`,
            description,
            images: ["/og/og-blog.webp"],
        },
    }
}

export default async function BlogIndexPage({ searchParams }: BlogPageProps) {
    const { category } = await searchParams
    const allPosts = await getAllBlogPosts()
    const activeCategory = category && CATEGORY_LABELS[category] ? category : undefined

    const filtered = activeCategory
        ? allPosts.filter((post) => (post as any).frontmatter?.category === activeCategory)
        : allPosts

    const counts = new Map<string, number>()
    for (const post of allPosts) {
        const slug = (post as any).frontmatter?.category
        counts.set(slug, (counts.get(slug) ?? 0) + 1)
    }
    const chips: CategoryChip[] = Object.entries(CATEGORY_LABELS)
        .filter(([slug]) => (counts.get(slug) ?? 0) > 0)
        .map(([slug, label]) => ({
            slug,
            label,
            count: counts.get(slug) ?? 0,
        }))

    const collectionJsonLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: activeCategory
            ? `${CATEGORY_LABELS[activeCategory]} — Insights — Mad Brain`
            : "Insights — Mad Brain",
        description:
            "Practical writing on databases, dashboards, SaaS, and the work of shipping software.",
        url: `${SITE.url}/blog`,
        isPartOf: { "@type": "WebSite", url: SITE.url, name: "Mad Brain" },
        about: activeCategory
            ? { "@type": "Thing", name: CATEGORY_LABELS[activeCategory] }
            : undefined,
        hasPart: filtered.slice(0, 24).map((post) => ({
            "@type": "BlogPosting",
            headline: (post as any).frontmatter?.title,
            url: `${SITE.url}/blog/${post.slug}`,
            datePublished: (post as any).frontmatter?.publishedAt,
            dateModified: (post as any).frontmatter?.updatedAt ?? (post as any).frontmatter?.publishedAt,
            image: (post as any).frontmatter?.coverImage,
            description: (post as any).frontmatter?.description,
        })),
    }

    const breadcrumbJsonLd = buildBreadcrumbJsonLd([
        { name: "Home", url: SITE.url },
        { name: "Insights", url: `${SITE.url}/blog` },
    ])

    return (
        <>
            <JsonLd id="organization" data={buildOrganizationJsonLd()} />
            <JsonLd id="organization" data={breadcrumbJsonLd} />
            <JsonLd id="organization" data={collectionJsonLd} />

            <main className="bg-background">
                <section className="border-b border-border">
                    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
                        <p className="text-xs font-medium uppercase tracking-wider text-accent">
                            Insights
                        </p>
                        <h1 className="mt-3 font-mono text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
                            Insights<span className="text-accent">.</span>
                        </h1>
                        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                            Practical writing on databases, dashboards, SaaS, and the work of
                            shipping software.
                        </p>
                        {chips.length > 0 && (
                            <div className="mt-8">
                                <CategoryChips chips={chips} activeSlug={activeCategory} />
                            </div>
                        )}
                    </div>
                </section>

                <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
                    {filtered.length === 0 ? (
                        <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-border bg-card p-10 text-center md:p-14">
                            <p className="text-lg font-semibold text-foreground">
                                No posts in this category yet.
                            </p>
                            <p className="max-w-md text-sm text-muted-foreground md:text-base">
                                We&apos;re working on it. In the meantime, browse everything we&apos;ve
                                published.
                            </p>
                            <Button asChild variant="outline" className="mt-2">
                                <Link href="/blog">View all posts</Link>
                            </Button>
                        </div>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                            {filtered.map((post, index) => (
                                <BlogCard
                                    key={post.slug}
                                    href={`/blog/${post.slug}`}
                                    title={(post as any).frontmatter?.title}
                                    description={(post as any).frontmatter?.description}
                                    categoryLabel={
                                        CATEGORY_LABELS[(post as any).frontmatter?.category] ?? "Insights"
                                    }
                                    coverImage={(post as any).frontmatter?.coverImage}
                                    publishedAt={(post as any).frontmatter?.publishedAt}
                                    readingMinutes={(post as any).readingTime?.minutes}
                                    priority={index < 3}
                                />
                            ))}
                        </div>
                    )}
                </section>

                <section className="border-t border-border bg-card">
                    <div className="mx-auto flex w-full max-w-4xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:items-center md:py-20 md:text-center lg:px-8">
                        <p className="text-xs font-medium uppercase tracking-wider text-accent">
                            Working on something?
                        </p>
                        <h2 className="font-mono text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
                            Tell us what you&apos;re building<span className="text-accent">.</span>
                        </h2>
                        <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                            A focused studio of senior developers. Custom databases,
                            dashboards, and SaaS products shipped in weeks.
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                            <Button asChild>
                                <Link href="/tools/project-cost-estimator">
                                    Get an estimate
                                    <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.5} />
                                </Link>
                            </Button>
                            <Button asChild variant="outline">
                                <Link href="/book">Book a 30-min call</Link>
                            </Button>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}
