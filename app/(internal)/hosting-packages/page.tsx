// app/(internal)/hosting-packages/page.tsx
import { type JSX } from "react"
import { type Metadata } from "next"

import HostingPackagesContent from "@/components/payments/HostingPackagesContent"
import { SITE } from "@/lib/site"

export function generateMetadata(): Metadata {
    return {
        title: "Managed hosting & maintenance",
        description:
            "Fully managed hosting and maintenance for Mad Brain clients with shipped projects. A complete managed environment, not just hosting space. Pick the rhythm that fits.",
        robots: { index: false, follow: false },
        alternates: { canonical: `${SITE.url}/hosting-packages` },
        openGraph: {
            title: "Managed hosting & maintenance — Mad Brain",
            description: "A complete managed cloud environment for shipped projects. Three plans, one source of truth.",
            url: `${SITE.url}/hosting-packages`,
            type: "website",
            images: [{ url: "/og/og-default.webp", width: 1200, height: 630 }],
        },
        twitter: {
            card: "summary_large_image",
            title: "Managed hosting & maintenance — Mad Brain",
            description: "A complete managed cloud environment for shipped projects.",
            images: ["/og/og-default.webp"],
        },
    }
}

export default function HostingPackagesPage(): JSX.Element {
    return <HostingPackagesContent />
}
