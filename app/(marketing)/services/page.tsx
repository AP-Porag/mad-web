// app/(marketing)/services/page.tsx
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Calculator, LifeBuoy, Workflow } from "lucide-react"

import { Button } from "@/components/ui/button"
import { JsonLd } from "@/components/shared/JsonLd"
import { ServiceCard } from "@/components/shared/ServiceCard"
import { FAQ } from "@/components/shared/FAQ"
// import { SERVICES } from "@/content/services"
import { services as SERVICES } from "@/content/services"
import { SITE } from "@/lib/site"
import { buildBreadcrumbJsonLd } from "@/lib/seo"
import { cn } from "@/lib/utils"

type MegaMenuColumn = "build" | "automate" | "fix"

type ServiceCategory = {
    key: MegaMenuColumn
    overline: string
    heading: string
    description: string
}

const SERVICE_CATEGORIES: ServiceCategory[] = [
    {
        key: "build",
        overline: "Build",
        heading: "Build from scratch",
        description:
            "Custom software made for your workflow — not generic SaaS bent into shape.",
    },
    {
        key: "automate",
        overline: "Automate",
        heading: "Automate and connect",
        description:
            "Move data between tools, scrape what you need, and let AI handle the repetitive parts.",
    },
    {
        key: "fix",
        overline: "Fix & Maintain",
        heading: "Fix and maintain",
        description:
            "Modernize legacy systems, tune slow databases, and keep the thing running after launch.",
    },
]

type OtherWay = {
    href: string
    title: string
    description: string
    iconName: "process" | "hosting" | "estimate"
}

const OTHER_WAYS: OtherWay[] = [
    {
        href: "/process",
        title: "How we work",
        description:
            "Scope, build, ship, maintain. See the four-stage process behind every project.",
        iconName: "process",
    },
    {
        href: "/hosting-packages",
        title: "Hosting & maintenance",
        description:
            "Monthly retainers for hosting, monitoring, and ongoing improvements after launch.",
        iconName: "hosting",
    },
    {
        href: "/tools/project-cost-estimator",
        title: "Get an estimate",
        description:
            "Answer a few questions about your project. Get a scoped price range in your inbox.",
        iconName: "estimate",
    },
]

const FAQ_ITEMS: { question: string; answer: string }[] = [
    {
        question: "How do you scope a project?",
        answer:
            "We start with a 30-minute call to understand the problem, the people involved, and the rough budget. From there, you get a written scope with deliverables, milestones, and a fixed price. No vague proposals.",
    },
    {
        question: "What's the typical timeline?",
        answer:
            "Most small projects ship in 4–8 weeks. SaaS MVPs and admin systems usually take 8–16 weeks. We commit to a date once the scope is locked, and we share weekly progress so you always know where things stand.",
    },
    {
        question: "Do you work with international clients?",
        answer:
            "Yes. We've shipped projects for clients across 15+ countries — US, UK, Australia, Canada, Germany, and beyond. We coordinate around your time zone for calls and use async-friendly tools for everything else.",
    },
    {
        question: "What stack do you use?",
        answer:
            "Next.js, React, Node.js, Laravel, Python, PostgreSQL, MongoDB, AWS, and Vercel form the core. We pick the right tool for the problem — not the shiniest one. If you have an existing stack, we work within it.",
    },
    {
        question: "What happens after launch?",
        answer:
            "We offer optional monthly retainers for hosting, monitoring, bug fixes, and small improvements. No retainer is required — but most clients keep one because they want the people who built it to keep it running.",
    },
]

export function generateMetadata(): Metadata {
    const title = "Services — Custom software development"
    const description =
        "Custom databases, SaaS MVPs, admin dashboards, AI integration, and more. See all twelve services Mad Brain delivers."
    const url = `${SITE.url}/services`

    return {
        title,
        description,
        alternates: {
            canonical: url,
        },
        openGraph: {
            type: "website",
            url,
            title,
            description,
            siteName: "Mad Brain",
            images: [
                {
                    url: "/og/og-services.webp",
                    width: 1200,
                    height: 630,
                    alt: "Mad Brain services — custom software development",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: ["/og/og-services.webp"],
        },
    }
}

export default function ServicesPage(): React.JSX.Element {
    // const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    //     { name: "Home", item: SITE.url },
    //     { name: "Services", item: `${SITE.url}/services` },
    // ])
    const breadcrumbJsonLd = buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
    ])

    return (
        <>
            <JsonLd id="services-breadcrumb-jsonld" data={breadcrumbJsonLd} />

            <PageHeader />

            <section
                aria-label="Services by category"
                className="border-b border-border bg-background"
            >
                <div className="mx-auto max-w-7xl px-6 pb-20 lg:px-8 lg:pb-28">
                    <div className="space-y-20 lg:space-y-28">
                        {SERVICE_CATEGORIES.map((category) => (
                            <CategorySection key={category.key} category={category} />
                        ))}
                    </div>
                </div>
            </section>

            <OtherWaysBand />

            <section
                aria-label="Frequently asked questions"
                className="bg-background"
            >
                <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8 lg:py-28">
                    <div className="mb-10 space-y-3 lg:mb-12">
                        <p className="text-xs font-medium uppercase tracking-wider text-accent">
                            FAQ
                        </p>
                        <h2 className="font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Common questions
                        </h2>
                        <p className="text-base text-muted-foreground">
                            The short answers. For anything else, get in touch.
                        </p>
                    </div>

                    <FAQ id="services-faq-jsonld" items={FAQ_ITEMS} />

                    <div className="mt-12 flex flex-col items-start gap-3 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-muted-foreground">
                            Still have a question?
                        </p>
                        <Button asChild variant="outline" size="sm">
                            <Link href="/contact">
                                Talk to us
                                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    )
}

function PageHeader(): React.JSX.Element {
    return (
        <section
            aria-label="Services overview"
            className="border-b border-border bg-background"
        >
            <div className="mx-auto max-w-7xl px-6 pb-16 pt-20 lg:px-8 lg:pb-20 lg:pt-28">
                <div className="max-w-3xl space-y-6">
                    <p className="text-xs font-medium uppercase tracking-wider text-accent">
                        Services
                    </p>
                    <h1 className="font-mono text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                        What we build
                        <span className="text-accent">.</span>
                    </h1>
                    <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                        Twelve services across three categories. Pick the one that fits
                        your problem — or use the cost estimator if you&apos;re not sure.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                        <Button asChild size="lg">
                            <Link href="/tools/project-cost-estimator">
                                Get an estimate
                                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="lg">
                            <Link href="/book">Book a 15-min call</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}

function CategorySection({
    category,
}: {
    category: ServiceCategory
}): React.JSX.Element {
    const services = SERVICES.filter((s) => s.megaMenuColumn === category.key)

    if (services.length === 0) {
        return <></>
    }

    return (
        <div
            id={category.key}
            className="scroll-mt-24"
            aria-label={category.heading}
        >
            <div className="mb-10 grid gap-6 border-b border-border pb-8 lg:mb-12 lg:grid-cols-3 lg:gap-12">
                <div className="lg:col-span-1">
                    <p className="text-xs font-medium uppercase tracking-wider text-accent">
                        {category.overline}
                    </p>
                    <h2 className="mt-3 font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                        {category.heading}
                    </h2>
                </div>
                <div className="lg:col-span-2">
                    <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                        {category.description}
                    </p>
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {services.map((service) => (
                    <ServiceCard key={service.slug} service={service} />
                ))}
            </div>
        </div>
    )
}

function OtherWaysBand(): React.JSX.Element {
    return (
        <section
            aria-label="Other ways we help"
            className="border-b border-border bg-muted/40"
        >
            <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
                <div className="mb-10 max-w-2xl space-y-3 lg:mb-12">
                    <p className="text-xs font-medium uppercase tracking-wider text-accent">
                        Other ways we help
                    </p>
                    <h2 className="font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                        Not ready for a full build?
                    </h2>
                    <p className="text-base text-muted-foreground sm:text-lg">
                        Most projects start somewhere smaller. Pick the path that fits.
                    </p>
                </div>

                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {OTHER_WAYS.map((way) => (
                        <li key={way.href}>
                            <OtherWayCard way={way} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

function OtherWayCard({ way }: { way: OtherWay }): React.JSX.Element {
    const Icon =
        way.iconName === "process"
            ? Workflow
            : way.iconName === "hosting"
                ? LifeBuoy
                : Calculator

    return (
        <Link
            href={way.href}
            className={cn(
                "group flex h-full flex-col gap-4 rounded-xl border border-border bg-background p-6 transition-colors",
                "hover:border-foreground/30",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            )}
        >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted/60 text-muted-foreground transition-colors group-hover:text-foreground">
                <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div className="flex flex-1 flex-col gap-2">
                <h3 className="text-base font-semibold text-foreground">{way.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                    {way.description}
                </p>
            </div>
            <div className="flex items-center text-sm font-medium text-foreground">
                <span className="transition-transform group-hover:translate-x-0.5">
                    Learn more
                </span>
                <ArrowRight
                    className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                />
            </div>
        </Link>
    )
}