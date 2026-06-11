// app/(marketing)/tools/page.tsx
import type { Metadata } from "next"
import Link from "next/link"
import { icons, ArrowUpRight } from "lucide-react"

import { TestimonialsSection } from "@/components/shared/TestimonialsSection"
import { JsonLd } from "@/components/shared/JsonLd"
import { Button } from "@/components/ui/button"
import { getLiveTools } from "@/content/tools"
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo"
import { SITE } from "@/lib/site"

const PATH = "/tools"

export function generateMetadata(): Metadata {
    return buildMetadata({
        title: "Free tools for builders",
        description:
            "Calculators and generators to help scope projects, plan budgets, and ship faster. No signup required.",
        path: PATH,
        ogImage: "/og/og-tools.webp",
    })
}

export default function ToolsHubPage(): React.JSX.Element {
    const tools = getLiveTools()

    const collectionJsonLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Free tools for builders",
        description:
            "Calculators and generators to help scope projects, plan budgets, and ship faster.",
        url: `${SITE.url}${PATH}`,
        isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
        hasPart: tools.map((tool) => ({
            "@type": "WebApplication",
            name: tool.title,
            url: `${SITE.url}/tools/${tool.slug}`,
            applicationCategory: "BusinessApplication",
        })),
    }

    const breadcrumbJsonLd = buildBreadcrumbJsonLd([
        { name: "Home", url: SITE.url },
        { name: "Tools", url: `${SITE.url}${PATH}` },
    ])

    const suggestSubject = encodeURIComponent("Tool suggestion")
    const suggestHref = `/contact?subject=${suggestSubject}`

    return (
        <main>
            <JsonLd id="tools-collection" data={collectionJsonLd} />
            <JsonLd id="tools-breadcrumb" data={breadcrumbJsonLd} />

            <section className="border-b border-border" aria-labelledby="tools-heading">
                <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
                    <p className="text-xs uppercase tracking-wider text-accent">Free tools</p>
                    <h1
                        id="tools-heading"
                        className="mt-3 font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                    >
                        Free tools for builders
                        <span className="text-accent">.</span>
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                        Calculators and generators to help scope projects, plan budgets, and ship faster. No signup required.
                    </p>
                </div>
            </section>

            <section aria-label="Available tools" className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {tools.map((tool) => {
                        const Icon = icons[tool.iconName as keyof typeof icons] ?? icons.Box
                        return (
                            <Link
                                key={tool.slug}
                                href={`/tools/${tool.slug}`}
                                className="group flex flex-col rounded-xl border border-border bg-background p-6 transition-colors hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="flex size-10 items-center justify-center rounded-lg bg-muted/60">
                                        <Icon strokeWidth={1.5} className="size-5 text-muted-foreground" aria-hidden />
                                    </span>
                                    <ArrowUpRight
                                        strokeWidth={1.5}
                                        className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                                        aria-hidden
                                    />
                                </div>
                                <h2 className="mt-5 font-mono text-lg font-semibold tracking-tight text-foreground">
                                    {tool.title}
                                </h2>
                                <p className="mt-2 text-sm leading-6 text-muted-foreground">{tool.tagline}</p>
                            </Link>
                        )
                    })}
                </div>

                <div className="mt-12 rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center">
                    <h2 className="font-mono text-lg font-semibold tracking-tight text-foreground">
                        More tools coming soon
                    </h2>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                        We build these one at a time so each one is worth using. Tell us what would help you most.
                    </p>
                    <div className="mt-5">
                        <Button asChild variant="outline">
                            <Link href={suggestHref}>Suggest a tool</Link>
                        </Button>
                    </div>
                </div>
            </section>

            <section className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6">
                <TestimonialsSection context="general" variant="grid" limit={3} />
            </section>
        </main>
    )
}