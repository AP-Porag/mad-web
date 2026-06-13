// lib/seo.ts
// FIX: buildBreadcrumbJsonLd was missing its closing brace after the patch —
// every export below it ended up "inside" the function, causing the parse error.
// This is the complete corrected file.

import type { Metadata } from "next"

import { SITE } from "@/lib/site"
import { absoluteUrl } from "@/lib/utils"

export type BuildMetadataInput = {
    readonly title: string
    readonly description: string
    readonly path: string
    readonly ogImage?: string
    readonly noindex?: boolean
    readonly type?: "website" | "article" | "profile"
    readonly publishedTime?: string
    readonly modifiedTime?: string
    readonly authors?: ReadonlyArray<string>
    readonly keywords?: ReadonlyArray<string>
}

export function buildMetadata(input: BuildMetadataInput): Metadata {
    const url = absoluteUrl(input.path)
    const ogImage = input.ogImage ?? "/og/ogdefault.webp"

    return {
        title: input.title,
        description: input.description,
        keywords: input.keywords ? [...input.keywords] : undefined,
        alternates: {
            canonical: url,
        },
        robots: input.noindex
            ? { index: false, follow: false }
            : { index: true, follow: true },
        openGraph: {
            type: input.type ?? "website",
            title: input.title,
            description: input.description,
            url,
            siteName: "Mad Brain",
            locale: "en_US",
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: input.title,
                    type: "image/webp",
                },
            ],
            ...(input.publishedTime && { publishedTime: input.publishedTime }),
            ...(input.modifiedTime && { modifiedTime: input.modifiedTime }),
            ...(input.authors && { authors: [...input.authors] }),
        },
        twitter: {
            card: "summary_large_image",
            title: input.title,
            description: input.description,
            images: [ogImage],
            creator: "@madbraindev",
        },
    }
}

type JsonLdValue =
    | string
    | number
    | boolean
    | null
    | { readonly [key: string]: JsonLdValue }
    | ReadonlyArray<JsonLdValue>

export type JsonLdData = { readonly [key: string]: JsonLdValue }

export function buildOrganizationJsonLd(): JsonLdData {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${SITE.url}#organization`,
        name: SITE.name,
        legalName: "Mad Brain",
        url: SITE.url,
        logo: {
            "@type": "ImageObject",
            url: absoluteUrl("/madbrainlogohorizontallight2x.png"),
            width: 600,
            height: 120,
        },
        image: absoluteUrl("/og/oghome.webp"),
        description: SITE.description,
        email: SITE.email,
        founder: {
            "@type": "Person",
            name: SITE.founder,
            jobTitle: SITE.founderRole,
        },
        foundingDate: "2023",
        knowsAbout: [
            "Custom Database Development",
            "SaaS MVP Development",
            "Admin Dashboard Development",
            "Excel to Web App Conversion",
            "API Integration",
            "Web Scraping",
            "AI Integration",
            "Mobile App Development",
            "Legacy System Modernization",
            "Database Optimization",
        ],
        areaServed: SITE.supportedRegions.map((region) => ({
            "@type": "Country",
            name: region,
        })),
        contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: SITE.email,
            availableLanguage: ["English"],
            areaServed: ["US", "GB", "EU", "AU", "NZ", "CA"],
        },
        sameAs: [
            SITE.social.linkedin,
            SITE.social.twitter,
            SITE.social.facebook,
            SITE.social.instagram,
            SITE.social.youtube,
            SITE.social.github,
        ],
    }
}

export function buildWebSiteJsonLd(): JsonLdData {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE.url}#website`,
        url: SITE.url,
        name: SITE.name,
        description: SITE.description,
        publisher: { "@id": `${SITE.url}#organization` },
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
}

export type BreadcrumbItem = {
    readonly name: string
    /** Relative path like "/services" (preferred) */
    readonly path?: string
    /** Absolute URL — accepted for backwards compatibility with older pages */
    readonly url?: string
}

export function buildBreadcrumbJsonLd(
    items: ReadonlyArray<BreadcrumbItem>,
): JsonLdData {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => {
            // Normalize: prefer `path`, fall back to `url`, never pass undefined.
            const target = item.path ?? item.url ?? "/"
            return {
                "@type": "ListItem",
                position: index + 1,
                name: item.name,
                item: target.startsWith("http") ? target : absoluteUrl(target),
            }
        }),
    }
}

export type FaqItem = {
    readonly question: string
    readonly answer: string
}

export function buildFaqJsonLd(faqs: ReadonlyArray<FaqItem>): JsonLdData {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
            },
        })),
    }
}

export type ServiceJsonLdInput = {
    readonly name: string
    readonly description: string
    readonly slug: string
    readonly serviceType?: string
    readonly keywords?: ReadonlyArray<string>
}

export function buildServiceJsonLd(input: ServiceJsonLdInput): JsonLdData {
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        name: input.name,
        description: input.description,
        serviceType: input.serviceType ?? "Custom Software Development",
        url: absoluteUrl(`/services/${input.slug}`),
        provider: { "@id": `${SITE.url}#organization` },
        areaServed: SITE.supportedRegions.map((region) => ({
            "@type": "Country",
            name: region,
        })),
        ...(input.keywords && { keywords: input.keywords.join(", ") }),
    }
}

export type ArticleJsonLdInput = {
    readonly title: string
    readonly description: string
    readonly slug: string
    readonly publishedAt: string
    readonly updatedAt?: string
    readonly author: string
    readonly image?: string
    readonly category?: string
}

export function buildArticleJsonLd(input: ArticleJsonLdInput): JsonLdData {
    return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: input.title,
        description: input.description,
        image: input.image ? absoluteUrl(input.image) : absoluteUrl("/og/ogblog.webp"),
        datePublished: input.publishedAt,
        dateModified: input.updatedAt ?? input.publishedAt,
        author: {
            "@type": "Person",
            name: input.author,
        },
        publisher: { "@id": `${SITE.url}#organization` },
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": absoluteUrl(`/blog/${input.slug}`),
        },
        ...(input.category && { articleSection: input.category }),
    }
}

export type WebApplicationJsonLdInput = {
    readonly name: string
    readonly description: string
    readonly slug: string
    readonly category?: string
}

export function buildWebApplicationJsonLd(
    input: WebApplicationJsonLdInput,
): JsonLdData {
    return {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: input.name,
        description: input.description,
        url: absoluteUrl(`/tools/${input.slug}`),
        applicationCategory: input.category ?? "BusinessApplication",
        operatingSystem: "Web Browser",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
        },
        publisher: { "@id": `${SITE.url}#organization` },
    }
}

export function buildWebPageJsonLd(input: {
    readonly title: string
    readonly description: string
    readonly path: string
}): JsonLdData {
    return {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": absoluteUrl(input.path),
        url: absoluteUrl(input.path),
        name: input.title,
        description: input.description,
        isPartOf: { "@id": `${SITE.url}#website` },
        publisher: { "@id": `${SITE.url}#organization` },
        inLanguage: "en-US",
    }
}
