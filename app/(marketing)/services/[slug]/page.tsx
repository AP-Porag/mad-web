// app/(marketing)/services/[slug]/page.tsx

import type { Metadata } from "next"
import type React from "react"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ArrowRight, Check, ChevronRight } from "lucide-react"

import { FinalCTA } from "@/components/home/FinalCTA"
import { FAQ } from "@/components/shared/FAQ"
import { JsonLd } from "@/components/shared/JsonLd"
import { ServiceCard } from "@/components/shared/ServiceCard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    getRelatedServices,
    getServiceBySlug,
    services,
    type ServiceColumn,
} from "@/content/services"
import {
    buildBreadcrumbJsonLd,
    buildFaqJsonLd,
    buildServiceJsonLd,
} from "@/lib/seo"
import { SITE } from "@/lib/site"

type ServicePageProps = {
    params: Promise<{ slug: string }>
}

const COLUMN_LABELS: Record<ServiceColumn, string> = {
    build: "BUILD",
    automate: "AUTOMATE",
    fix: "FIX & MAINTAIN",
}

function stripTrailingPeriod(text: string): string {
    return text.replace(/\.$/, "")
}

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
    return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({
    params,
}: ServicePageProps): Promise<Metadata> {
    const { slug } = await params
    const service = getServiceBySlug(slug)
    if (!service) return {}

    const pageUrl = `${SITE.url}/services/${service.slug}`
    const titleBase = stripTrailingPeriod(service.longTitle)
    const ogImage = `/og/og-services-${service.slug}.webp`

    return {
        title: titleBase,
        description: service.metaDescription,
        keywords: service.keywords,
        alternates: { canonical: pageUrl },
        openGraph: {
            type: "website",
            siteName: "Mad Brain",
            url: pageUrl,
            title: titleBase,
            description: service.metaDescription,
            locale: "en_US",
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: titleBase,
                },
                {
                    url: "/og/og-services.webp",
                    width: 1200,
                    height: 630,
                    alt: "Mad Brain services",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: titleBase,
            description: service.metaDescription,
            images: [ogImage],
        },
        robots: { index: true, follow: true },
    }
}

export default async function ServicePage({
    params,
}: ServicePageProps): Promise<React.JSX.Element> {
    const { slug } = await params
    const service = getServiceBySlug(slug)
    if (!service) notFound()

    const related = getRelatedServices(service.slug, 3)
    const categoryLabel = COLUMN_LABELS[service.megaMenuColumn]
    const pageUrl = `${SITE.url}/services/${service.slug}`

    // const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    //     { name: "Home", url: SITE.url },
    //     { name: "Services", url: `${SITE.url}/services` },
    //     { name: service.title, url: pageUrl },
    // ])
    const breadcrumbJsonLd = buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.title, path: `/services/${service.slug}` },
    ])
    const serviceJsonLd = buildServiceJsonLd({
        name: stripTrailingPeriod(service.longTitle),
        description: service.description,
        slug: service.slug,
        serviceType: service.title,
        keywords: service.keywords,
    })
    const faqJsonLd = buildFaqJsonLd(service.faqs)

    const headingLast = service.longTitle.endsWith(".")
    const headingBase = headingLast
        ? service.longTitle.slice(0, -1)
        : service.longTitle

    return (
        <>
            <JsonLd id={`service-breadcrumb-${service.slug}`} data={breadcrumbJsonLd} />
            <JsonLd id={`service-schema-${service.slug}`} data={serviceJsonLd} />
            <JsonLd id={`service-faq-${service.slug}`} data={faqJsonLd} />

            {/* Breadcrumb */}
            <nav
                aria-label="Breadcrumb"
                className="container mx-auto max-w-6xl px-4 pt-8 sm:px-6"
            >
                <ol className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    <li>
                        <Link
                            href="/"
                            className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        >
                            Home
                        </Link>
                    </li>
                    <li aria-hidden="true" className="text-muted-foreground/60">
                        <ChevronRight className="h-3 w-3" strokeWidth={1.5} />
                    </li>
                    <li>
                        <Link
                            href="/services"
                            className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        >
                            Services
                        </Link>
                    </li>
                    <li aria-hidden="true" className="text-muted-foreground/60">
                        <ChevronRight className="h-3 w-3" strokeWidth={1.5} />
                    </li>
                    <li className="text-foreground" aria-current="page">
                        {service.title}
                    </li>
                </ol>
            </nav>

            {/* Header */}
            <section className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                    {categoryLabel}
                </p>
                <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-6xl">
                    {headingBase}
                    {headingLast ? <span className="text-accent">.</span> : null}
                </h1>
                <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl">
                    {service.description}
                </p>
            </section>

            {/* Who this is for */}
            <section
                aria-labelledby="who-this-is-for"
                className="border-t border-border bg-muted/30"
            >
                <div className="container mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
                    <h2
                        id="who-this-is-for"
                        className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
                    >
                        Who this is for
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
                        Three patterns we see most often. If one of these sounds like your team, this service likely fits.
                    </p>
                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {service.buyerProfiles.map((profile) => (
                            <Card
                                key={profile.title}
                                className="rounded-xl border-border bg-background shadow-none"
                            >
                                <CardContent className="p-6">
                                    <h3 className="text-base font-semibold text-foreground">
                                        {profile.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                        {profile.description}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* What you get */}
            <section
                aria-labelledby="what-you-get"
                className="border-t border-border"
            >
                <div className="container mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
                    <h2
                        id="what-you-get"
                        className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
                    >
                        What you get
                    </h2>
                    <ul className="mt-10 grid gap-5 sm:grid-cols-2">
                        {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-3">
                                <span
                                    aria-hidden="true"
                                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent"
                                >
                                    <Check className="h-4 w-4" strokeWidth={2} />
                                </span>
                                <span className="text-base leading-relaxed text-foreground">
                                    {item}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Our approach */}
            <section
                aria-labelledby="our-approach"
                className="border-t border-border bg-muted/30"
            >
                <div className="container mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
                    <h2
                        id="our-approach"
                        className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
                    >
                        Our approach
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
                        How a typical {service.title.toLowerCase()} project moves from first call to live in production.
                    </p>
                    <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {service.approach.map((step, index) => (
                            <li key={step.title} className="relative">
                                <div className="font-display text-3xl font-semibold leading-none text-accent sm:text-4xl">
                                    {String(index + 1).padStart(2, "0")}
                                </div>
                                <h3 className="mt-4 text-base font-semibold text-foreground">
                                    {step.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    {step.description}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Stack we use */}
            <section
                aria-labelledby="stack-we-use"
                className="border-t border-border"
            >
                <div className="container mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
                    <h2
                        id="stack-we-use"
                        className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
                    >
                        Stack we use
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
                        Boring, proven tools that other senior developers can maintain. No exotic choices that lock you in.
                    </p>
                    <ul className="mt-8 flex flex-wrap gap-2">
                        {service.stack.map((tech) => (
                            <li key={tech}>
                                <Badge
                                    variant="secondary"
                                    className="rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground hover:bg-muted"
                                >
                                    {tech}
                                </Badge>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Mid-page CTA */}
            <section
                aria-labelledby="ready-to-start"
                className="border-t border-border"
            >
                <div className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
                    <Card className="rounded-xl border-border bg-muted/40 shadow-none">
                        <CardContent className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
                            <div className="max-w-2xl">
                                <h2
                                    id="ready-to-start"
                                    className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
                                >
                                    Ready to start
                                    <span className="text-accent">?</span>
                                </h2>
                                <p className="mt-3 text-base text-muted-foreground">
                                    Get a scoped estimate within 24 hours, or book a 15-minute call to talk through your project.
                                </p>
                            </div>
                            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                                <Button asChild size="lg" className="rounded-lg">
                                    <Link href="/tools/project-cost-estimator">
                                        Get an estimate
                                        <ArrowRight
                                            className="ml-1 h-4 w-4"
                                            strokeWidth={1.5}
                                            aria-hidden="true"
                                        />
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    size="lg"
                                    variant="outline"
                                    className="rounded-lg"
                                >
                                    <Link href="/book">Book a call</Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* FAQ */}
            <section
                aria-labelledby="common-questions"
                className="border-t border-border bg-muted/30"
            >
                <div className="container mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
                    <h2
                        id="common-questions"
                        className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
                    >
                        Common questions
                    </h2>
                    <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                        The questions clients ask most before starting a {service.title.toLowerCase()} project.
                    </p>
                    <div className="mt-10">
                        <FAQ items={service.faqs} includeJsonLd={false} />
                    </div>
                </div>
            </section>

            {/* Related services */}
            {related.length > 0 ? (
                <section
                    aria-labelledby="related-services"
                    className="border-t border-border"
                >
                    <div className="container mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <h2
                                    id="related-services"
                                    className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl"
                                >
                                    Related services
                                </h2>
                                <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                                    Other things we do in the same category. Often shipped together.
                                </p>
                            </div>
                            <Link
                                href="/services"
                                className="text-sm font-medium text-accent transition-colors hover:text-accent/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                            >
                                See all services →
                            </Link>
                        </div>
                        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {related.map((relatedService) => (
                                <ServiceCard
                                    key={relatedService.slug}
                                    service={relatedService}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            ) : null}

            <FinalCTA />
        </>
    )
}