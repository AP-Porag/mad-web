// app/(marketing)/page.tsx
import type { Metadata } from "next"

import { CaseStudyTeaser } from "@/components/home/CaseStudyTeaser"
import { FinalCTA } from "@/components/home/FinalCTA"
import { Hero } from "@/components/home/Hero"
import { HomeFaq } from "@/components/home/HomeFaq"
import { ProcessTeaser } from "@/components/home/ProcessTeaser"
import { ServicesGrid } from "@/components/home/ServicesGrid"
import { SocialProof } from "@/components/home/SocialProof"
import { JsonLd } from "@/components/shared/JsonLd"
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo"
import { SITE } from "@/lib/site"

const HOMEPAGE_TITLE = "Mad Brain — Custom software development studio"
const HOMEPAGE_DESCRIPTION =
    "Mad Brain is a focused studio of senior developers shipping custom databases, dashboards, and SaaS products across full-stack, AI, and infrastructure. 100+ projects across 15+ countries."

const HOME_FAQS: { question: string; answer: string }[] = [
    {
        question: "How do you scope a project?",
        answer:
            "We start with a 30-minute discovery call to understand the problem. Within 24 hours, you get a written estimate with a clear scope, timeline, and fixed price. No vague proposals or surprise change orders.",
    },
    {
        question: "What is the typical timeline?",
        answer:
            "Most projects ship in 4 to 10 weeks. Small custom tools land in 2 to 4 weeks. SaaS MVPs run 8 to 14 weeks. You see weekly demos throughout the build, so nothing is a surprise at the end.",
    },
    {
        question: "Do you work with international clients?",
        answer:
            "Yes. We work with teams across the US, UK, EU, Canada, Australia, and New Zealand. We sync to your time zone for calls and reply inside one business day on weekdays.",
    },
    {
        question: "What stack do you use?",
        answer:
            "Next.js and React on the front. Laravel, Node.js, or NestJS on the back. PostgreSQL, MySQL, or MongoDB for data. AWS or VPS for hosting. We pick the stack that fits the problem, not the trend cycle.",
    },
    {
        question: "What happens after launch?",
        answer:
            "You own the code and the infrastructure. We offer an optional hosting and maintenance retainer if you want us to keep things running. Most clients stay on with us for the first year.",
    },
]

export function generateMetadata(): Metadata {
    return {
        title: { absolute: HOMEPAGE_TITLE },
        description: HOMEPAGE_DESCRIPTION,
        alternates: { canonical: SITE.url },
        openGraph: {
            type: "website",
            url: SITE.url,
            siteName: "Mad Brain",
            title: HOMEPAGE_TITLE,
            description: HOMEPAGE_DESCRIPTION,
            locale: "en_US",
            images: [
                {
                    url: "/og/og-home.webp",
                    width: 1200,
                    height: 630,
                    alt: "Mad Brain — Custom software development studio",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: HOMEPAGE_TITLE,
            description: HOMEPAGE_DESCRIPTION,
            images: ["/og/og-home.webp"],
        },
    }
}

export default function HomePage(): React.JSX.Element {
    const websiteJsonLd = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: "Mad Brain",
        description: HOMEPAGE_DESCRIPTION,
        publisher: { "@id": `${SITE.url}/#organization` },
        inLanguage: "en-US",
        potentialAction: {
            "@type": "SearchAction",
            target: {
                "@type": "EntryPoint",
                urlTemplate: `${SITE.url}/blog?q={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
        },
    }

    const webPageJsonLd = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${SITE.url}/#webpage`,
        url: SITE.url,
        name: HOMEPAGE_TITLE,
        description: HOMEPAGE_DESCRIPTION,
        isPartOf: { "@id": `${SITE.url}/#website` },
        about: { "@id": `${SITE.url}/#organization` },
        primaryImageOfPage: {
            "@type": "ImageObject",
            url: `${SITE.url}/og/og-home.webp`,
            width: 1200,
            height: 630,
        },
        inLanguage: "en-US",
    }

    const breadcrumbJsonLd = buildBreadcrumbJsonLd([
        { name: "Home", url: SITE.url },
    ])

    const faqJsonLd = buildFaqJsonLd(HOME_FAQS)

    return (
        <>
            <JsonLd id="home-website" data={websiteJsonLd} />
            <JsonLd id="home-webpage" data={webPageJsonLd} />
            <JsonLd id="home-breadcrumb" data={breadcrumbJsonLd} />
            <JsonLd id="home-faq" data={faqJsonLd} />
            <Hero />
            <SocialProof />
            <ServicesGrid />
            <CaseStudyTeaser />
            <ProcessTeaser />
            <HomeFaq faqs={HOME_FAQS} />
            <FinalCTA />
        </>
    )
}