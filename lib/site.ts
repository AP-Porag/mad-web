// lib/site.ts
export type SiteConfig = {
    readonly name: string
    readonly url: string
    readonly description: string
    readonly tagline: string
    readonly ogImage: string
    readonly founder: string
    readonly founderRole: string
    readonly email: string
    readonly social: {
        readonly linkedin: string
        readonly twitter: string
        readonly facebook: string
        readonly instagram: string
        readonly youtube: string
        readonly github: string
    }
    readonly supportedRegions: ReadonlyArray<string>
    readonly defaultLocale: string
    readonly currency: string
}

export const SITE: SiteConfig = {
    name: "Mad Brain",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://madbrain.dev",
    description:
        "Mad Brain is a focused studio of senior developers shipping custom databases, dashboards, and SaaS products across full-stack, AI, and infrastructure.",
    tagline: "Custom software development studio.",
    ogImage: "/og/og-home.webp",
    founder: "Asraf Porag",
    founderRole: "Founder & Lead Engineer",
    email: "hello@madbrain.dev",
    social: {
        linkedin: "https://www.linkedin.com/company/madbraindev",
        twitter: "https://twitter.com/madbraindev",
        facebook: "https://www.facebook.com/madbraindev",
        instagram: "https://www.instagram.com/madbraindev",
        youtube: "https://www.youtube.com/@madbraindev",
        github: "https://github.com/madbraindev",
    },
    supportedRegions: [
        "United States",
        "United Kingdom",
        "European Union",
        "Australia",
        "New Zealand",
        "Canada",
    ],
    defaultLocale: "en_US",
    currency: "USD",
}

export const SITE_ID = "madbrain-dev"
