// /app/(marketing)/work/page.tsx
import type { Metadata } from "next"

import { FinalCTA } from "@/components/home/FinalCTA"
import { JsonLd } from "@/components/shared/JsonLd"
import { WorkGrid } from "@/components/shared/WorkGrid"
import { getAllWorkSummaries } from "@/lib/mdx"
import { SITE } from "@/lib/site"

const PAGE_PATH = "/work"
const PAGE_TITLE = "Our work — case studies"
const PAGE_DESCRIPTION =
    "Software we've built for logistics, SaaS, recruiting, healthcare, and ecommerce clients. See real outcomes."
const OG_IMAGE = "/og/og-work.webp"

export function generateMetadata(): Metadata {
    const url = `${SITE.url}${PAGE_PATH}`
    return {
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        alternates: { canonical: url },
        openGraph: {
            type: "website",
            url,
            title: `${PAGE_TITLE} — Mad Brain`,
            description: PAGE_DESCRIPTION,
            siteName: "Mad Brain",
            images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Mad Brain — selected work" }],
        },
        twitter: {
            card: "summary_large_image",
            title: `${PAGE_TITLE} — Mad Brain`,
            description: PAGE_DESCRIPTION,
            images: [OG_IMAGE],
        },
    }
}

export default function WorkPage(): React.JSX.Element {
    const studies = getAllWorkSummaries()
    const pageUrl = `${SITE.url}${PAGE_PATH}`

    const collectionJsonLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        url: pageUrl,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        isPartOf: { "@id": `${SITE.url}#website` },
        publisher: { "@id": `${SITE.url}#organization` },
        hasPart: studies.map((study) => ({
            "@type": "CreativeWork",
            "@id": `${SITE.url}/work/${study.slug}`,
            name: study.title,
            headline: study.title,
            description: study.metaDescription,
            url: `${SITE.url}/work/${study.slug}`,
            datePublished: study.publishedAt,
            image: `${SITE.url}${study.heroImage}`,
            author: { "@id": `${SITE.url}#organization` },
        })),
    }

    const breadcrumbJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
            { "@type": "ListItem", position: 2, name: "Work", item: pageUrl },
        ],
    }

    return (
        <>
            <section className="border-b border-border bg-background">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
                    <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                        Selected work
                    </p>
                    <h1 className="mt-4 font-mono text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                        Work we&rsquo;ve shipped.
                    </h1>
                    <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
                        Real projects, real outcomes. Filter by what we did.
                    </p>
                </div>
            </section>

            <section
                aria-label="Case studies"
                className="bg-background"
            >
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                    <WorkGrid studies={studies} />
                </div>
            </section>

            <FinalCTA />

            <JsonLd id="work-collection-jsonld" data={collectionJsonLd} />
            <JsonLd id="work-breadcrumb-jsonld" data={breadcrumbJsonLd} />
        </>
    )
}