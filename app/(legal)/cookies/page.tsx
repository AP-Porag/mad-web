// app/(legal)/cookies/page.tsx
// NOTE: This cookies notice is placeholder, real-feeling content.
// Have a qualified lawyer review it before production launch.

import type { Metadata } from "next"
import Link from "next/link"

import { LegalShell } from "@/components/legal/LegalShell"
import { JsonLd } from "@/components/shared/JsonLd"
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo"
import { SITE } from "@/lib/site"

const PATH = "/cookies"
const LAST_UPDATED = "2026-06-09"

export function generateMetadata(): Metadata {
    return buildMetadata({
        title: "Cookies Notice",
        description:
            "The cookies Mad Brain sets, the third parties that may set cookies, and how you can control or opt out of them.",
        path: PATH,
    })
}

const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Cookies Notice",
    description:
        "The cookies Mad Brain sets, the third parties that may set cookies, and how you can control or opt out of them.",
    url: `${SITE.url}${PATH}`,
    inLanguage: "en-US",
    dateModified: LAST_UPDATED,
    isPartOf: { "@type": "WebSite", name: "Mad Brain", url: SITE.url },
    publisher: { "@type": "Organization", name: "Mad Brain", url: SITE.url },
}

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Legal", path: "/privacy" },
    { name: "Cookies Notice", path: PATH },
])

export default function CookiesNoticePage(): React.JSX.Element {
    return (
        <>
            <JsonLd id="cookies-webpage-jsonld" data={webPageJsonLd} />
            <JsonLd id="cookies-breadcrumb-jsonld" data={breadcrumbJsonLd} />

            <LegalShell
                title="Cookies Notice"
                description="This notice explains the cookies madbrain.dev uses and how you stay in control of them."
                lastUpdated={LAST_UPDATED}
            >
                <p>
                    A cookie is a small file a website stores in your browser. Mad Brain
                    uses cookies sparingly. Nothing optional loads until you choose to
                    accept it through our consent banner.
                </p>

                <h2>What cookies we set</h2>
                <p>
                    These are essential and always active, because the site needs them to
                    work.
                </p>
                <ul>
                    <li>
                        <strong>Consent preference</strong> &mdash; remembers your cookie
                        choice so we don&rsquo;t ask on every visit.
                    </li>
                    <li>
                        <strong>Theme preference</strong> &mdash; remembers whether you use
                        light or dark mode.
                    </li>
                </ul>

                <h2>What third parties set</h2>
                <p>These load only after you opt in. If you decline, they never run.</p>
                <ul>
                    <li>
                        <strong>Google Analytics or Plausible</strong> &mdash; measures
                        which pages are useful. Loads only with your analytics consent.
                    </li>
                    <li>
                        <strong>Vercel Analytics</strong> &mdash; basic, privacy-friendly
                        traffic measurement. Loads only with your analytics consent.
                    </li>
                    <li>
                        <strong>Google AdSense</strong> &mdash; used only on free tool pages
                        under <Link href="/tools">/tools</Link>. Loads only with your
                        marketing consent.
                    </li>
                </ul>

                <h2>How to opt out</h2>
                <p>You are always in control.</p>
                <ul>
                    <li>
                        Change your choice any time using the cookie banner, or by clearing
                        your saved preference.
                    </li>
                    <li>
                        Block or delete cookies in your browser settings. The site still
                        works, though some measurement stops.
                    </li>
                </ul>

                <h2>Changes to this notice</h2>
                <p>
                    We may update this notice as the site grows. When we do, we will
                    revise the &ldquo;Last updated&rdquo; date at the top of this page.
                </p>

                <h2>Contact</h2>
                <p>
                    Questions about cookies? Email{" "}
                    <a href="mailto:hello@madbrain.dev">hello@madbrain.dev</a> or use our{" "}
                    <Link href="/contact">contact page</Link>.
                </p>
            </LegalShell>
        </>
    )
}
