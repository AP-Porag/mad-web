// app/(marketing)/about/page.tsx
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { BeliefsGrid } from "@/components/about/BeliefsGrid"
import { FounderSection } from "@/components/about/FounderSection"
import { TeamGrid } from "@/components/about/TeamGrid"
import { WorldMap } from "@/components/about/WorldMap"
import { JsonLd } from "@/components/shared/JsonLd"
import { TestimonialsSection } from "@/components/shared/TestimonialsSection"
import { Button } from "@/components/ui/button"
import { getFounder } from "@/content/team"
import { SITE } from "@/lib/site"
import { cn } from "@/lib/utils"

const PATH = "/about"
const PAGE_URL = `${SITE.url}${PATH}`

const PAGE_TITLE = "About · Custom software studio"
const PAGE_DESCRIPTION =
    "Mad Brain is a custom software development studio led by senior engineers. 12+ years of shipping. 100+ projects. 15+ countries served."

const TECH_STACK: ReadonlyArray<{ label: string; group: string }> = [
    { label: "Next.js", group: "Frontend" },
    { label: "React", group: "Frontend" },
    { label: "TypeScript", group: "Frontend" },
    { label: "Tailwind CSS", group: "Frontend" },
    { label: "Node.js", group: "Backend" },
    { label: "Laravel", group: "Backend" },
    { label: "Python", group: "Backend" },
    { label: "FastAPI", group: "Backend" },
    { label: "PostgreSQL", group: "Data" },
    { label: "MongoDB", group: "Data" },
    { label: "Redis", group: "Data" },
    { label: "OpenAI", group: "AI" },
    { label: "Anthropic", group: "AI" },
    { label: "LangChain", group: "AI" },
    { label: "Vercel", group: "Infra" },
    { label: "AWS", group: "Infra" },
    { label: "Docker", group: "Infra" },
]

export function generateMetadata(): Metadata {
    return {
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        alternates: { canonical: PAGE_URL },
        openGraph: {
            type: "website",
            url: PAGE_URL,
            siteName: "Mad Brain",
            title: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            images: [
                {
                    url: "/og/og-about.webp",
                    width: 1200,
                    height: 630,
                    alt: "About Mad Brain — custom software development studio",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            images: ["/og/og-about.webp"],
        },
    }
}

export default function AboutPage(): React.JSX.Element {
    const founder = getFounder()
    const founderName = founder?.fullName ?? founder?.firstName ?? "our founder"
    const founderId = founder?.id ?? "founder"

    const aboutPageJsonLd: Record<string, unknown> = {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "@id": `${PAGE_URL}#aboutpage`,
        url: PAGE_URL,
        name: "About — Mad Brain",
        description: PAGE_DESCRIPTION,
        isPartOf: { "@id": `${SITE.url}#website` },
        primaryImageOfPage: {
            "@type": "ImageObject",
            url: `${SITE.url}/og/og-about.webp`,
        },
        mainEntity: founder
            ? {
                "@type": "Organization",
                "@id": `${SITE.url}#organization`,
                name: "Mad Brain",
                url: SITE.url,
                description:
                    "Mad Brain is a custom software development studio with senior developers across full-stack, AI, and infrastructure.",
                founder: {
                    "@type": "Person",
                    "@id": `${SITE.url}#${founderId}`,
                    name: founder.fullName ?? `${founder.firstName} ${founder.lastInitial ?? ""}`.trim(),
                    jobTitle: founder.role,
                    ...(founder.imageUrl ? { image: `${SITE.url}${founder.imageUrl}` } : {}),
                    ...(founder.socials?.linkedin
                        ? { sameAs: [founder.socials.linkedin, founder.socials.github].filter(Boolean) }
                        : {}),
                },
            }
            : undefined,
    }

    const placeJsonLd: Record<string, unknown> = {
        "@context": "https://schema.org",
        "@type": "Place",
        "@id": `${SITE.url}#headquarters`,
        name: "Mad Brain headquarters",
        address: {
            "@type": "PostalAddress",
            addressCountry: "BD",
            addressLocality: "Dhaka",
            addressRegion: "Dhaka Division",
        },
    }

    const breadcrumbJsonLd: Record<string, unknown> = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: SITE.url,
            },
            {
                "@type": "ListItem",
                position: 2,
                name: "About",
                item: PAGE_URL,
            },
        ],
    }

    return (
        <>
            <JsonLd id="aboutpage-jsonld" data={aboutPageJsonLd} />
            <JsonLd id="aboutpage-place-jsonld" data={placeJsonLd} />
            <JsonLd id="aboutpage-breadcrumb-jsonld" data={breadcrumbJsonLd} />

            {/* HERO */}
            <section
                aria-labelledby="about-hero"
                className="relative overflow-hidden border-b border-border bg-background"
            >
                <div className="absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(60%_60%_at_30%_20%,black,transparent)]">
                    <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl" />
                </div>
                <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:py-28">
                    <p className="mb-5 font-sans text-xs font-medium uppercase tracking-[0.18em] text-accent">
                        About Mad Brain
                    </p>
                    <h1
                        id="about-hero"
                        className="font-mono text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
                    >
                        Builders, not marketers.
                    </h1>
                    <div className="mt-8 max-w-2xl space-y-4 text-base text-muted-foreground sm:text-lg">
                        <p>
                            Mad Brain is a custom software development studio led by {founderName}. A focused team of senior developers across full-stack, AI, and infrastructure.
                        </p>
                        <p>
                            We&apos;ve shipped 100+ projects across 15+ countries over 12+ years. Custom databases, admin dashboards, SaaS products, AI workflows — software that actually does the job.
                        </p>
                        <p>
                            We&apos;re deliberately selective about projects. The work we take on, we do properly. No hand-offs to juniors. No outsourcing. No surprises.
                        </p>
                    </div>
                </div>
            </section>

            {/* FOUNDER */}
            <FounderSection />

            {/* TEAM (renders only if non-founder members exist) */}
            <TeamGrid />

            {/* BELIEFS */}
            <section
                aria-labelledby="about-beliefs"
                className="border-b border-border bg-background"
            >
                <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
                    <div className="mb-12 max-w-2xl">
                        <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                            What we believe
                        </p>
                        <h2
                            id="about-beliefs"
                            className="font-mono text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl"
                        >
                            Opinions earned by shipping.
                        </h2>
                        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                            Twelve years of building software for real teams shapes how we work. Here&apos;s what we&apos;ve learned.
                        </p>
                    </div>
                    <BeliefsGrid />
                </div>
            </section>

            {/* WHERE WE WORK */}
            <section
                aria-labelledby="about-locations"
                className="border-b border-border bg-background"
            >
                <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
                    <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
                        <div>
                            <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                                Where we work from
                            </p>
                            <h2
                                id="about-locations"
                                className="font-mono text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl"
                            >
                                Remote-first. Globally overlapping.
                            </h2>
                            <div className="mt-6 space-y-4 text-base text-muted-foreground sm:text-lg">
                                <p>
                                    Home base is Dhaka, Bangladesh. Clients are spread across the US, UK, EU, and Australia. Our day picks up around the time the US wraps theirs.
                                </p>
                                <p>
                                    Async-friendly by default. Daily written updates, recorded walkthroughs, and clean documentation. Calls happen when they help, not as a default. US evenings overlap cleanly with our mornings, which means same-day responses without anyone keeping odd hours.
                                </p>
                                <p>
                                    We&apos;ve worked across 15+ countries. Banking holidays in two hemispheres. Timezone math is muscle memory at this point.
                                </p>
                            </div>
                        </div>
                        <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                            <WorldMap />
                            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                <span className="inline-flex items-center gap-2">
                                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
                                    Home base
                                </span>
                                <span className="inline-flex items-center gap-2">
                                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-foreground" />
                                    Active clients
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TECH STACK */}
            <section
                aria-labelledby="about-stack"
                className="border-b border-border bg-background"
            >
                <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
                    <div className="mb-12 max-w-2xl">
                        <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                            The stack we lean on
                        </p>
                        <h2
                            id="about-stack"
                            className="font-mono text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl"
                        >
                            Boring tech, used well.
                        </h2>
                        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                            We pick tools by how they age, not how they trend. The stack below covers most of what we ship — we adapt to yours when it makes sense.
                        </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {(["Frontend", "Backend", "Data", "AI", "Infra"] as const).map((group) => {
                            const items = TECH_STACK.filter((t) => t.group === group)
                            if (items.length === 0) return null
                            return (
                                <div
                                    key={group}
                                    className="rounded-xl border border-border bg-card p-5"
                                >
                                    <p className="mb-3 font-sans text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                        {group}
                                    </p>
                                    <ul className="flex flex-wrap gap-2">
                                        {items.map((tech) => (
                                            <li
                                                key={tech.label}
                                                className={cn(
                                                    "inline-flex items-center rounded-md border border-border bg-background px-2.5 py-1",
                                                    "font-mono text-xs text-foreground",
                                                )}
                                            >
                                                {tech.label}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS (renders only if approved testimonials exist) */}
            <TestimonialsSection context="general" variant="grid" limit={6} />

            {/* FINAL CTA STRIP */}
            <section
                aria-labelledby="about-cta"
                className="bg-foreground text-background"
            >
                <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
                    <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
                        <div className="max-w-2xl">
                            <h2
                                id="about-cta"
                                className="font-mono text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
                            >
                                Have a project in mind?
                            </h2>
                            <p className="mt-5 text-base text-background/70 sm:text-lg">
                                Tell us what you&apos;re trying to build. We&apos;ll send a scoped estimate within 24 hours — or jump on a 15-minute call if you&apos;d rather talk it through.
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                            <Button
                                asChild
                                size="lg"
                                className="bg-background text-foreground hover:bg-background/90 focus-visible:ring-accent"
                            >
                                <Link href="/tools/project-cost-estimator">
                                    Get an estimate
                                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background focus-visible:ring-accent"
                            >
                                <Link href="/book">Or book a 15-min call</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}