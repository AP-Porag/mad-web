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
        "Mad Brain is a focused software studio building custom databases, dashboards, SaaS MVPs, and AI integrations for growing businesses.",
    tagline: "Custom software for growing businesses.",
    ogImage: "/og/oghome.webp",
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

// lib/site.ts

// export type SiteConfig = {
//   name: string
//   shortName: string
//   url: string
//   description: string
//   tagline: string
//   ogImage: string
//   contactEmail: string
//   founder: {
//     name: string
//     role: string
//   }
//   social: {
//     linkedin: string
//     twitter: string
//     facebook: string
//     instagram: string
//     youtube: string
//     github: string
//   }
//   supportedRegions: ReadonlyArray<string>
// }

// // NOTE: Update the social URLs below with your real profile links once they exist.
// // All six platforms are required for SEO sameAs schema. Use the canonical profile URL
// // for each platform (not the share URL, not the m.facebook.com mobile URL).
// export const SITE: SiteConfig = {
//   name: "Mad Brain",
//   shortName: "madbrain",
//   url: "https://madbrain.dev",
//   description: "Custom software for growing businesses.",
//   tagline: "Databases, dashboards, and SaaS products built by senior developers.",
//   ogImage: "/og/og-default.webp",
//   contactEmail: "hello@madbrain.dev",
//   founder: {
//     name: "Bishojit Roy Brinta",
//     role: "Founder & Lead Engineer",
//   },
//   social: {
//     // TODO: Replace each placeholder with the live profile URL before launch.
//     linkedin: "https://www.linkedin.com/company/madbrain-dev",
//     twitter: "https://x.com/madbraindev",
//     facebook: "https://www.facebook.com/madbraindev",
//     instagram: "https://www.instagram.com/madbraindev",
//     youtube: "https://www.youtube.com/@madbraindev",
//     github: "https://github.com/madbrain-dev",
//   },
//   supportedRegions: ["US", "UK", "EU", "AU", "NZ", "Canada"],
// } as const

// export const SOCIAL_LINKS: ReadonlyArray<{
//   key: keyof SiteConfig["social"]
//   label: string
//   href: string
// }> = [
//   { key: "linkedin", label: "LinkedIn", href: SITE.social.linkedin },
//   { key: "twitter", label: "X (Twitter)", href: SITE.social.twitter },
//   { key: "facebook", label: "Facebook", href: SITE.social.facebook },
//   { key: "instagram", label: "Instagram", href: SITE.social.instagram },
//   { key: "youtube", label: "YouTube", href: SITE.social.youtube },
//   { key: "github", label: "GitHub", href: SITE.social.github },
// ] as const
