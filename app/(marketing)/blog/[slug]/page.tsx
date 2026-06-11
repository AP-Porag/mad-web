// /app/(marketing)/blog/[slug]/page.tsx
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { format } from "date-fns"
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react"
import { MDXRemote } from "next-mdx-remote/rsc"
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code"

import { MDXComponents } from "@/components/mdx/MDXComponents"
import { AuthorBio } from "@/components/shared/AuthorBio"
import { BlogCard } from "@/components/shared/BlogCard"
import { JsonLd } from "@/components/shared/JsonLd"
import { ReadingTime } from "@/components/shared/ReadingTime"
import { Button } from "@/components/ui/button"
import { getFounder, TEAM_MEMBERS, type TeamMember } from "@/content/team"
import {
    getBlogPostBySlug,
    getBlogSlugs,
    getRelatedBlogPosts,
} from "@/lib/mdx"
import { buildBreadcrumbJsonLd } from "@/lib/seo"
import { SITE } from "@/lib/site"

const CATEGORY_LABELS: Record<string, string> = {
    "services-related": "Services & How-Tos",
    "research-data": "Research & Data",
    "tutorials-guides": "Tutorials & Guides",
    "industry-insights": "Industry Insights",
    "behind-the-build": "Behind the Build",
}

const prettyCodeOptions: PrettyCodeOptions = {
    theme: {
        light: "github-light",
        dark: "github-dark-dimmed",
    },
    keepBackground: false,
    defaultLang: "plaintext",
}

type BlogPostPageProps = {
    params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
    const slugs = await getBlogSlugs()
    return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
    params,
}: BlogPostPageProps): Promise<Metadata> {
    const { slug } = await params
    const post = await getBlogPostBySlug(slug)
    if (!post) {
        return {
            title: "Post not found",
            robots: { index: false, follow: false },
        }
    }
    const { frontmatter } = post
    const ogImage = frontmatter.ogImage ?? frontmatter.coverImage ?? "/og/og-blog.webp"
    const url = `${SITE.url}/blog/${post.slug}`
    const author = resolveAuthor(frontmatter.author)

    return {
        title: frontmatter.title,
        description: frontmatter.description,
        alternates: { canonical: url },
        authors: author ? [{ name: displayAuthorName(author) }] : undefined,
        keywords: frontmatter.tags,
        openGraph: {
            type: "article",
            url,
            title: `${frontmatter.title} — Mad Brain`,
            description: frontmatter.description,
            siteName: "Mad Brain",
            publishedTime: frontmatter.publishedAt,
            modifiedTime: frontmatter.updatedAt ?? frontmatter.publishedAt,
            authors: author ? [displayAuthorName(author)] : undefined,
            tags: frontmatter.tags,
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: frontmatter.title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: `${frontmatter.title} — Mad Brain`,
            description: frontmatter.description,
            images: [ogImage],
        },
    }
}

function resolveAuthor(authorId: string): TeamMember | undefined {
    const explicit = TEAM_MEMBERS.find((m) => m.id === authorId)
    if (explicit) return explicit
    return getFounder()
}

function displayAuthorName(member: TeamMember): string {
    if (member.visibility.showFullName && member.fullName) return member.fullName
    return `${member.firstName}${member.lastInitial ? ` ${member.lastInitial}` : ""}`
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { slug } = await params
    const post = await getBlogPostBySlug(slug)
    if (!post) notFound()

    const { frontmatter, content, readingTime } = post
    const author = resolveAuthor(frontmatter.author)
    const authorName = author ? displayAuthorName(author) : "Mad Brain Team"
    const categoryLabel =
        CATEGORY_LABELS[frontmatter.category] ?? "Insights"
    const publishedFormatted = format(new Date(frontmatter.publishedAt), "MMMM d, yyyy")
    const updatedFormatted = frontmatter.updatedAt
        ? format(new Date(frontmatter.updatedAt), "MMMM d, yyyy")
        : null
    const ogImage = frontmatter.ogImage ?? frontmatter.coverImage ?? "/og/og-blog.webp"
    const url = `${SITE.url}/blog/${post.slug}`

    const related = await getRelatedBlogPosts(
        post.slug,
        frontmatter.category,
        frontmatter.tags,
        3
    )

    const articleJsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: frontmatter.title,
        description: frontmatter.description,
        image: [ogImage.startsWith("http") ? ogImage : `${SITE.url}${ogImage}`],
        datePublished: frontmatter.publishedAt,
        dateModified: frontmatter.updatedAt ?? frontmatter.publishedAt,
        keywords: frontmatter.tags?.join(", "),
        articleSection: categoryLabel,
        inLanguage: "en-US",
        wordCount: readingTime.words,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        author: author
            ? {
                "@type": "Person",
                name: authorName,
                ...(author.socials?.linkedin ? { url: author.socials.linkedin } : {}),
                ...(author.visibility.showRole ? { jobTitle: author.role } : {}),
            }
            : {
                "@type": "Organization",
                name: "Mad Brain",
                url: SITE.url,
            },
        publisher: {
            "@type": "Organization",
            name: "Mad Brain",
            url: SITE.url,
            logo: {
                "@type": "ImageObject",
                url: `${SITE.url}/madbrain-logo-horizontal-light.svg`,
            },
        },
    }

    const breadcrumbJsonLd = buildBreadcrumbJsonLd([
        { name: "Home", url: SITE.url },
        { name: "Insights", url: `${SITE.url}/blog` },
        { name: frontmatter.title, url },
    ])

    return (
        <>
            <JsonLd data={articleJsonLd} />
            <JsonLd data={breadcrumbJsonLd} />

            <article className="bg-background">
                <header className="border-b border-border">
                    <div className="mx-auto w-full max-w-3xl px-4 pb-10 pt-10 sm:px-6 md:pt-14 lg:px-8 lg:pt-16">
                        <nav aria-label="Breadcrumb" className="mb-8">
                            <Link
                                href="/blog"
                                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
                            >
                                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                                Back to insights
                            </Link>
                        </nav>

                        <Link
                            href={`/blog?category=${frontmatter.category}`}
                            className="inline-flex w-fit items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground"
                        >
                            {categoryLabel}
                        </Link>

                        <h1 className="mt-5 font-mono text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl md:text-5xl">
                            {frontmatter.title}
                        </h1>

                        <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                            {frontmatter.description}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs uppercase tracking-wider text-muted-foreground">
                            {author && (
                                <span className="font-medium text-foreground">
                                    {authorName}
                                </span>
                            )}
                            <span className="flex items-center gap-1.5">
                                <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
                                <time dateTime={frontmatter.publishedAt}>
                                    {publishedFormatted}
                                </time>
                            </span>
                            <ReadingTime minutes={readingTime.minutes} />
                            {updatedFormatted && (
                                <span className="text-[10px]">
                                    Updated{" "}
                                    <time dateTime={frontmatter.updatedAt}>{updatedFormatted}</time>
                                </span>
                            )}
                        </div>
                    </div>
                </header>

                {frontmatter.coverImage && (
                    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
                        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-muted">
                            <Image
                                src={frontmatter.coverImage}
                                alt={frontmatter.title}
                                fill
                                sizes="(min-width: 1024px) 1024px, 100vw"
                                priority
                                className="object-cover"
                            />
                        </div>
                    </div>
                )}

                <div className="mx-auto w-full max-w-3xl px-4 pb-16 sm:px-6 lg:px-8">
                    <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:font-sans prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-12 prose-h2:text-2xl md:prose-h2:text-3xl prose-h3:mt-8 prose-h3:text-xl md:prose-h3:text-2xl prose-p:leading-relaxed prose-p:text-foreground/90 prose-a:text-accent prose-a:no-underline hover:prose-a:underline prose-strong:text-foreground prose-code:rounded prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm prose-code:before:content-none prose-code:after:content-none prose-pre:rounded-lg prose-pre:border prose-pre:border-border prose-pre:bg-card prose-img:rounded-xl prose-img:border prose-img:border-border prose-blockquote:border-l-accent prose-blockquote:not-italic prose-blockquote:text-foreground prose-li:text-foreground/90">
                        <MDXRemote
                            source={content}
                            components={MDXComponents}
                            options={{
                                mdxOptions: {
                                    rehypePlugins: [
                                        [
                                            rehypePrettyCode as unknown as (
                                                options: PrettyCodeOptions
                                            ) => unknown,
                                            prettyCodeOptions,
                                        ],
                                    ],
                                },
                            }}
                        />
                    </div>

                    {author && (
                        <div className="mt-12 border-t border-border pt-10">
                            <AuthorBio author={author} email={SITE.contactEmail} />
                        </div>
                    )}
                </div>

                {related.length > 0 && (
                    <section
                        aria-label="Related posts"
                        className="border-t border-border bg-card"
                    >
                        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
                            <div className="flex items-end justify-between gap-4">
                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wider text-accent">
                                        Keep reading
                                    </p>
                                    <h2 className="mt-2 font-mono text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                                        Related posts
                                    </h2>
                                </div>
                                <Link
                                    href="/blog"
                                    className="hidden items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-accent md:inline-flex"
                                >
                                    All insights
                                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                                </Link>
                            </div>
                            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                                {related.map((post) => (
                                    <BlogCard
                                        key={post.slug}
                                        href={`/blog/${post.slug}`}
                                        title={post.frontmatter.title}
                                        description={post.frontmatter.description}
                                        categoryLabel={
                                            CATEGORY_LABELS[post.frontmatter.category] ?? "Insights"
                                        }
                                        coverImage={post.frontmatter.coverImage}
                                        publishedAt={post.frontmatter.publishedAt}
                                        readingMinutes={post.readingTime.minutes}
                                    />
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                <section className="border-t border-border">
                    <div className="mx-auto flex w-full max-w-4xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:items-center md:py-20 md:text-center lg:px-8">
                        <p className="text-xs font-medium uppercase tracking-wider text-accent">
                            Have a project in mind?
                        </p>
                        <h2 className="font-mono text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
                            Let&apos;s talk about what you&apos;re building<span className="text-accent">.</span>
                        </h2>
                        <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                            Custom databases, dashboards, and SaaS products built by senior
                            developers. Get an estimate in minutes or book a 15-minute call.
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                            <Button asChild>
                                <Link href="/tools/project-cost-estimator">
                                    Get an estimate
                                    <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.5} />
                                </Link>
                            </Button>
                            <Button asChild variant="outline">
                                <Link href="/book">Book a 15-min call</Link>
                            </Button>
                        </div>
                    </div>
                </section>
            </article>
        </>
    )
}