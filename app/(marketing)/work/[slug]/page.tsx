// app/(marketing)/work/[slug]/page.tsx
// FULL REPLACEMENT — delete everything in this file and paste this.
// Your page still imports getAllWorkSlugs / getRelatedWork / getWorkBySlug,
// but /lib/mdx.ts exports getAllWorkStudies / getRelatedWorkStudies /
// getWorkStudyBySlug with a FLAT WorkStudy shape (study.title, study.body,
// study.readingTimeMinutes — no .frontmatter). This file matches that exactly.
// /lib/mdx.ts needs NO changes.

import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { ArrowRight, Calendar, Layers, TrendingUp, Users } from 'lucide-react'
import remarkGfm from 'remark-gfm'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CaseStudyCard } from '@/components/shared/CaseStudyCard'
import { JsonLd } from '@/components/shared/JsonLd'
import { ReadingTime } from '@/components/shared/ReadingTime'
import { mdxComponents } from '@/components/mdx/MDXComponents'

import { workCustomLayouts } from '@/content/customLayouts'

import {
    getAllWorkStudies,
    getRelatedWorkStudies,
    getWorkStudyBySlug,
} from '@/lib/mdx'
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd } from '@/lib/seo'
import { cn } from '@/lib/utils'

const SITE_URL = 'https://madbrain.dev'

type PageProps = {
    params: Promise<{ slug: string }>
}

export const dynamicParams = false
export const revalidate = 3600

export async function generateStaticParams(): Promise<{ slug: string }[]> {
    return getAllWorkStudies().map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params
    const study = getWorkStudyBySlug(slug)

    if (!study) {
        return {
            title: 'Case study not found',
            robots: { index: false, follow: false },
        }
    }

    const url = `${SITE_URL}/work/${slug}`
    const ogImage = study.ogImage ?? study.heroImage ?? '/og/ogwork.webp'
    const description = study.metaDescription

    return {
        title: study.title,
        description,
        alternates: { canonical: url },
        openGraph: {
            title: study.title,
            description,
            url,
            type: 'article',
            siteName: 'Mad Brain',
            publishedTime: study.publishedAt,
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: `${study.title} — Mad Brain case study`,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: study.title,
            description,
            images: [ogImage],
        },
    }
}

export default async function CaseStudyPage({ params }: PageProps) {
    const { slug } = await params
    const study = getWorkStudyBySlug(slug)

    if (!study) notFound()

    const CustomLayout = workCustomLayouts[slug]
    if (CustomLayout) return <CustomLayout study={study} />

    const related = getRelatedWorkStudies(slug, study.category, 2)
    const url = `${SITE_URL}/work/${slug}`

    const breadcrumbJsonLd = buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Work', path: '/work' },
        { name: study.title, path: `/work/${slug}` },
    ])

    const organizationJsonLd = buildOrganizationJsonLd()

    const creativeWorkJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: study.title,
        headline: study.title,
        description: study.metaDescription,
        url,
        image: `${SITE_URL}${study.ogImage ?? study.heroImage}`,
        datePublished: study.publishedAt,
        keywords: study.stack.join(', '),
        about: study.industry,
        author: {
            '@type': 'Organization',
            name: 'Mad Brain',
            url: SITE_URL,
        },
        publisher: {
            '@type': 'Organization',
            name: 'Mad Brain',
            url: SITE_URL,
        },
    } as const

    return (
        <>
            <JsonLd id="work-breadcrumb" data={[breadcrumbJsonLd, creativeWorkJsonLd, organizationJsonLd]} />

            <main className="pb-20 sm:pb-28">
                {/* 1. Breadcrumb */}
                <nav
                    aria-label="Breadcrumb"
                    className="border-b border-border bg-background"
                >
                    <ol className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-4 text-xs font-medium uppercase tracking-wider text-muted-foreground sm:px-6 lg:px-8">
                        <li>
                            <Link
                                href="/"
                                className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                            >
                                Home
                            </Link>
                        </li>
                        <li aria-hidden className="text-border">/</li>
                        <li>
                            <Link
                                href="/work"
                                className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                            >
                                Work
                            </Link>
                        </li>
                        <li aria-hidden className="text-border">/</li>
                        <li className="truncate text-foreground" aria-current="page">
                            {study.title}
                        </li>
                    </ol>
                </nav>

                {/* 2. Hero Band */}
                <section className="border-b border-border bg-background">
                    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                            <Badge
                                variant="outline"
                                className="border-accent/30 bg-accent/5 text-accent hover:bg-accent/10"
                            >
                                {study.category}
                            </Badge>
                            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                {study.industry}
                            </span>
                            <span aria-hidden className="text-border">·</span>
                            <ReadingTime minutes={study.readingTimeMinutes} />
                        </div>

                        <h1 className="mt-6 font-mono text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:mt-8 sm:text-4xl md:text-5xl lg:text-6xl">
                            {study.title}
                        </h1>

                        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:mt-8 sm:text-xl">
                            {study.outcome}
                        </p>
                    </div>
                </section>

                {/* 3. Two-column meta block */}
                <section
                    aria-labelledby="challenge-heading"
                    className="border-b border-border bg-background"
                >
                    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-5 lg:gap-16 lg:px-8 lg:py-16">
                        <div className="lg:col-span-3">
                            <h2
                                id="challenge-heading"
                                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                            >
                                The challenge
                            </h2>
                            <p className="mt-4 text-base leading-relaxed text-foreground sm:text-lg">
                                {study.challenge ?? study.outcome}
                            </p>
                        </div>

                        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 lg:col-span-2 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-border lg:border-l lg:border-border lg:pl-10">
                            <MetaStat
                                icon={<Calendar className="h-4 w-4" strokeWidth={1.5} aria-hidden />}
                                label="Timeline"
                                value={study.timeline}
                            />
                            <MetaStat
                                icon={<Users className="h-4 w-4" strokeWidth={1.5} aria-hidden />}
                                label="Team size"
                                value={study.teamSize}
                            />
                            <MetaStat
                                icon={<Layers className="h-4 w-4" strokeWidth={1.5} aria-hidden />}
                                label="Primary stack"
                                value={study.stack.slice(0, 3).join(', ')}
                            />
                            <MetaStat
                                icon={<TrendingUp className="h-4 w-4" strokeWidth={1.5} aria-hidden />}
                                label="Outcome"
                                value={(study as any).primaryMetric ?? study.outcome}
                            />
                        </dl>
                    </div>
                </section>

                {/* 4. Hero Screenshot */}
                <section
                    aria-label={`${study.title} — project screenshot`}
                    className="bg-background"
                >
                    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
                        <figure className="overflow-hidden rounded-xl border border-border bg-muted/30">
                            <Image
                                src={study.heroImage}
                                alt={
                                    (study as any).heroImageAlt ??
                                    `${study.title} — primary interface screenshot`
                                }
                                width={1920}
                                height={1080}
                                priority
                                className="h-auto w-full"
                                sizes="(max-width: 1024px) 100vw, 1024px"
                            />
                        </figure>
                    </div>
                </section>

                {/* 5. MDX content body */}
                <article
                    aria-label="Case study narrative"
                    className="bg-background"
                >
                    <div className="mx-auto max-w-3xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
                        <MDXRemote
                            source={study.body}
                            components={mdxComponents}
                            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
                        />
                    </div>
                </article>

                {/* 6. Tech stack */}
                <section
                    aria-labelledby="tech-stack-heading"
                    className="border-t border-border bg-background"
                >
                    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                        <h2
                            id="tech-stack-heading"
                            className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                        >
                            Built with
                        </h2>
                        <ul className="mt-6 flex flex-wrap gap-2">
                            {study.stack.map((tech) => (
                                <li key={tech}>
                                    <span className="inline-flex items-center rounded-lg border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent">
                                        {tech}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* 7. Related case studies */}
                {related.length > 0 && (
                    <section
                        aria-labelledby="related-heading"
                        className="border-t border-border bg-background"
                    >
                        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
                            <div className="flex flex-wrap items-end justify-between gap-4">
                                <h2
                                    id="related-heading"
                                    className="font-mono text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl md:text-4xl"
                                >
                                    More case studies
                                </h2>
                                <Link
                                    href="/work"
                                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                                >
                                    All work
                                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                                </Link>
                            </div>

                            <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
                                {related.map((item) => (
                                    <li key={item.slug}>
                                        <CaseStudyCard study={item} />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                )}

                {/* 8. Final CTA strip */}
                <section
                    aria-labelledby="case-study-cta-heading"
                    className="border-t border-border bg-background"
                >
                    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                        <div
                            className={cn(
                                'flex flex-col items-start justify-between gap-8',
                                'rounded-xl border border-border bg-muted/20 p-8 sm:p-10',
                                'lg:flex-row lg:items-center lg:p-12',
                            )}
                        >
                            <div className="max-w-xl">
                                <h2
                                    id="case-study-cta-heading"
                                    className="font-mono text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl"
                                >
                                    Got a project like this?
                                </h2>
                                <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
                                    Walk us through what you&apos;re trying to build. We&apos;ll
                                    tell you what&apos;s realistic, what it costs, and how fast
                                    it ships.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Button asChild size="lg">
                                    <Link href="/tools/project-cost-estimator">
                                        Get an estimate
                                        <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.5} aria-hidden />
                                    </Link>
                                </Button>
                                <Button asChild size="lg" variant="outline">
                                    <Link href="/book">Book a call</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}

type MetaStatProps = {
    icon: React.ReactNode
    label: string
    value: string
}

function MetaStat({ icon, label, value }: MetaStatProps) {
    return (
        <div className="flex flex-col gap-1.5 lg:py-5 lg:first:pt-0 lg:last:pb-0">
            <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                <span className="text-accent">{icon}</span>
                {label}
            </dt>
            <dd className="text-sm font-semibold text-foreground sm:text-base">
                {value}
            </dd>
        </div>
    )
}
