// app/(legal)/terms/page.tsx
// NOTE: These terms are placeholder, real-feeling content.
// Have a qualified lawyer review them before production launch.
// Governing law is set to Bangladesh as a starting point — confirm with counsel.

import type { Metadata } from "next"
import Link from "next/link"

import { LegalShell } from "@/components/legal/LegalShell"
import { JsonLd } from "@/components/shared/JsonLd"
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo"
import { SITE } from "@/lib/site"

const PATH = "/terms"
const LAST_UPDATED = "2026-06-09"

export function generateMetadata(): Metadata {
    return buildMetadata({
        title: "Terms of Service",
        description:
            "The terms that govern your use of madbrain.dev and any custom software development work Mad Brain delivers.",
        path: PATH,
    })
}

const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms of Service",
    description:
        "The terms that govern your use of madbrain.dev and any custom software development work Mad Brain delivers.",
    url: `${SITE.url}${PATH}`,
    inLanguage: "en-US",
    dateModified: LAST_UPDATED,
    isPartOf: { "@type": "WebSite", name: "Mad Brain", url: SITE.url },
    publisher: { "@type": "Organization", name: "Mad Brain", url: SITE.url },
}

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Legal", path: "/privacy" },
    { name: "Terms of Service", path: PATH },
])

export default function TermsOfServicePage(): React.JSX.Element {
    return (
        <>
            <JsonLd id="terms-webpage-jsonld" data={webPageJsonLd} />
            <JsonLd id="terms-breadcrumb-jsonld" data={breadcrumbJsonLd} />

            <LegalShell
                title="Terms of Service"
                description="These terms cover how you use this website and how we work together on a project."
                lastUpdated={LAST_UPDATED}
            >
                <p>
                    These Terms of Service (&ldquo;Terms&rdquo;) govern your use of
                    madbrain.dev and any work Mad Brain (&ldquo;we,&rdquo;
                    &ldquo;us,&rdquo; or &ldquo;our&rdquo;) delivers. Read them carefully.
                </p>

                <h2>Acceptance</h2>
                <p>
                    By using this site or engaging us for a project, you agree to these
                    Terms. If you do not agree, please do not use the site or our
                    services.
                </p>

                <h2>Services</h2>
                <p>
                    Mad Brain is a custom software development studio. We build custom
                    databases, dashboards, SaaS products, integrations, and related
                    software. The exact scope of any engagement is defined in a written
                    proposal or statement of work agreed with you.
                </p>

                <h2>Project terms</h2>
                <h3>Scope</h3>
                <p>
                    Each project has a defined scope agreed in writing before work starts.
                    Changes to scope are handled through a written change request and may
                    affect timeline and cost.
                </p>
                <h3>Payment</h3>
                <p>
                    Fees, milestones, and payment schedule are set out in your proposal.
                    Invoices are due within the terms stated on each invoice. Work may
                    pause on overdue accounts.
                </p>
                <h3>Intellectual property</h3>
                <p>
                    On full payment, ownership of the custom code we write for your
                    project transfers to you. We retain the right to reuse general
                    know-how, techniques, and non-client-specific components. Third-party
                    and open-source libraries remain under their own licenses.
                </p>

                <h2>Your responsibilities</h2>
                <p>
                    You agree to provide accurate information, timely feedback, and any
                    access or content we need to do the work. Delays on your side may
                    affect the delivery timeline.
                </p>

                <h2>Limitation of liability</h2>
                <p>
                    We deliver work with reasonable skill and care. To the extent allowed
                    by law, our total liability for any claim is limited to the fees you
                    paid for the specific engagement giving rise to the claim. We are not
                    liable for indirect or consequential losses.
                </p>

                <h2>Termination</h2>
                <p>
                    Either party may end an engagement with written notice as set out in
                    the proposal. On termination, you pay for work completed up to that
                    point, and we hand over deliverables produced and paid for.
                </p>

                <h2>Governing law</h2>
                <p>
                    These Terms are governed by the laws of Bangladesh. Any dispute will
                    be handled in the courts of Bangladesh, unless your proposal states
                    otherwise.
                </p>

                <h2>Changes to these terms</h2>
                <p>
                    We may update these Terms over time. When we do, we will revise the
                    &ldquo;Last updated&rdquo; date at the top of this page.
                </p>

                <h2>Contact</h2>
                <p>
                    Questions about these Terms? Email{" "}
                    <a href="mailto:hello@madbrain.dev">hello@madbrain.dev</a> or use our{" "}
                    <Link href="/contact">contact page</Link>.
                </p>
            </LegalShell>
        </>
    )
}
