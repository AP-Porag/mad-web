// app/(marketing)/tools/project-cost-estimator/page.tsx
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { EstimatorWizard } from "@/components/estimator/EstimatorWizard"
import { JsonLd } from "@/components/shared/JsonLd"
import { ToolPageShell } from "@/components/tools/ToolPageShell"
import { getTool } from "@/content/tools"
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildWebApplicationJsonLd, buildMetadata } from "@/lib/seo"
import { SITE } from "@/lib/site"

const SLUG = "project-cost-estimator"
const PATH = `/tools/${SLUG}`

export function generateMetadata(): Metadata {
    const tool = getTool(SLUG)
    return buildMetadata({
        title: "Project cost estimator — free tool",
        description: tool?.metaDescription ?? "Get a realistic project estimate in 90 seconds. No signup until the end.",
        path: PATH,
        ogImage: tool?.ogImage ?? "/og/og-estimate.webp",
    })
}

export default function ProjectCostEstimatorPage(): React.JSX.Element {
    const tool = getTool(SLUG)
    if (!tool) notFound()

    const url = `${SITE.url}${PATH}`

    const webAppJsonLd = buildWebApplicationJsonLd({
        name: tool.title,
        description: tool.metaDescription,
        slug: tool.slug,
    })

    const breadcrumbJsonLd = buildBreadcrumbJsonLd([
        { name: "Home", url: SITE.url },
        { name: "Tools", url: `${SITE.url}/tools` },
        { name: tool.title, url },
    ])

    const faqJsonLd = buildFaqJsonLd(tool.faqs)

    const howToJsonLd = {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: "How to estimate your project cost",
        description: "Six short steps to get a realistic price and timeline range.",
        step: tool.howToSteps.map((step, index) => ({
            "@type": "HowToStep",
            position: index + 1,
            name: step.name,
            text: step.text,
        })),
    }

    return (
        <>
            <JsonLd id="estimator-webapp" data={webAppJsonLd} />
            <JsonLd id="estimator-breadcrumb" data={breadcrumbJsonLd} />
            <JsonLd id="estimator-faq" data={faqJsonLd} />
            <JsonLd id="estimator-howto" data={howToJsonLd} />
            <ToolPageShell tool={tool}>
                <EstimatorWizard />
            </ToolPageShell>
        </>
    )
}
