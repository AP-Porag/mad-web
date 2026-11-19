// app/(legal)/privacy/page.tsx
// NOTE: This privacy policy is placeholder, real-feeling content.
// Have a qualified lawyer review it before production launch.

import type { Metadata } from "next"
import Link from "next/link"

import { LegalShell } from "@/components/legal/LegalShell"
import { JsonLd } from "@/components/shared/JsonLd"
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo"
import { SITE } from "@/lib/site"

const PATH = "/privacy"
const LAST_UPDATED = "2026-11-19"

export function generateMetadata(): Metadata {
    return buildMetadata({
        title: "Privacy Policy",
        description:
            "How Mad Brain collects, uses, and protects your data, the services we rely on, and the rights you have over your information.",
        path: PATH,
    })
}

const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy",
    description:
        "How Mad Brain collects, uses, and protects your data, the services we rely on, and the rights you have over your information.",
    url: `${SITE.url}${PATH}`,
    inLanguage: "en-US",
    dateModified: LAST_UPDATED,
    isPartOf: { "@type": "WebSite", name: "Mad Brain", url: SITE.url },
    publisher: { "@type": "Organization", name: "Mad Brain", url: SITE.url },
}

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Legal", path: "/privacy" },
    { name: "Privacy Policy", path: PATH },
])

export default function PrivacyPolicyPage(): React.JSX.Element {
    return (
        <>
            <JsonLd id="privacy-webpage-jsonld" data={webPageJsonLd} />
            <JsonLd id="privacy-breadcrumb-jsonld" data={breadcrumbJsonLd} />

            <LegalShell
                title="Privacy Policy"
                description="Mad Brain is a custom software development studio. This policy explains what we collect, why, and what control you have."
                lastUpdated={LAST_UPDATED}
            >
                <p>
                    This policy covers madbrain.dev and any custom software development
                    work Mad Brain (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or
                    &ldquo;our&rdquo;) delivers. We keep data collection to what the site
                    and our work actually need.
                </p>

                <h2>What we collect</h2>
                <p>We collect two kinds of information.</p>
                <ul>
                    <li>
                        <strong>Information you give us.</strong> When you fill in the
                        contact form, request an estimate, book a call, submit a
                        testimonial, subscribe to the newsletter, or chat with us, we
                        receive what you type &mdash; typically your name, email, company,
                        and project details.
                    </li>
                    <li>
                        <strong>Information collected automatically.</strong> With your
                        consent, analytics tools record basic usage data such as pages
                        viewed, approximate location, and device type. Nothing optional
                        loads until you accept it.
                    </li>
                    <li>
                        <strong>Spam-protection signals.</strong> When you use one of our
                        forms or the chat, we check that a real person sent it. This
                        involves your IP address, browser details, and how long the form
                        was open. See &ldquo;How we protect our forms from spam&rdquo;
                        below.
                    </li>
                </ul>

                <h2>How we use it</h2>
                <p>We use your information to:</p>
                <ul>
                    <li>reply to your message and scope your project;</li>
                    <li>send estimates, booking confirmations, and calendar invites;</li>
                    <li>run and improve the site once you have opted in to analytics;</li>
                    <li>send the newsletter, only if you asked for it.</li>
                </ul>
                <p>
                    We do not sell your data. We do not run ad-profiling on your personal
                    information.
                </p>

                <h2>How we protect our forms from spam</h2>
                <p>
                    Our contact form, cost estimator, booking form, testimonial form,
                    newsletter signup, hosting selection form, and chat are protected
                    against automated spam. We use three checks:
                </p>
                <ul>
                    <li>
                        <strong>A hidden field.</strong> Each form has a field people
                        can&rsquo;t see. Bots often fill it in. If it is filled, we discard
                        the submission.
                    </li>
                    <li>
                        <strong>A timing check.</strong> We measure how long a form was
                        open before it was sent. Submissions sent faster than a person
                        could type are rejected. We don&rsquo;t store this number.
                    </li>
                    <li>
                        <strong>Cloudflare Turnstile.</strong> A verification service from
                        Cloudflare, Inc. It runs in the background and usually needs no
                        action from you. Sometimes it asks you to tick a box. To tell
                        people from bots, Cloudflare processes signals such as your IP
                        address, browser and device details (like the user agent and TLS
                        fingerprint), and the page you are on. Cloudflare states these
                        signals are not used to identify, profile, or target you.
                    </li>
                </ul>
                <p>
                    We use these checks because we have a legitimate interest in keeping
                    our forms secure and our inbox free of spam. They are strictly
                    necessary to send a form, so they run without analytics consent. If
                    the check can&rsquo;t load (for example, because of a browser
                    blocker), you can always email us directly instead.
                </p>
                <p>
                    Cloudflare acts as our processor when it runs these checks, and as an
                    independent controller when it uses the signals to improve its bot
                    detection. Read the{" "}
                    <a
                        href="https://www.cloudflare.com/turnstile-privacy-policy/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Cloudflare Turnstile privacy addendum
                    </a>{" "}
                    for details.
                </p>

                <h2>Third-party services we use</h2>
                <p>
                    A few trusted providers process data on our behalf. Each is bound by
                    its own terms and handles data as a processor.
                </p>
                <ul>
                    <li>
                        <strong>Resend</strong> &mdash; sends transactional email such as
                        estimate results and booking confirmations.
                    </li>
                    <li>
                        <strong>Google Analytics or Plausible</strong> &mdash; measures site
                        usage. Loads only with your analytics consent.
                    </li>
                    <li>
                        <strong>Vercel</strong> &mdash; hosts the site and provides
                        privacy-friendly traffic measurement.
                    </li>
                    <li>
                        <strong>MongoDB Atlas</strong> &mdash; stores form submissions,
                        bookings, and chat sessions securely.
                    </li>
                    <li>
                        <strong>Cloudflare Turnstile</strong> &mdash; checks that form and
                        chat submissions come from a real person, not a bot. Loads only
                        when you use a form or open the chat.
                    </li>
                </ul>

                <h2>Your rights</h2>
                <p>
                    If you are in the EU, UK, or a region with similar rules, you have the
                    right to access, correct, export, or delete the personal data we hold
                    about you, and to withdraw consent at any time.
                </p>
                <p>
                    To exercise any of these rights, email{" "}
                    <a href="mailto:hello@madbrain.dev">hello@madbrain.dev</a>. We respond
                    within 30 days.
                </p>

                <h2>Data retention</h2>
                <p>
                    We keep project and enquiry data only as long as needed for the work
                    and our records, then delete it. Newsletter data stays until you
                    unsubscribe.
                </p>

                <h2>Children</h2>
                <p>
                    The site is meant for businesses and adults. We do not knowingly
                    collect data from children under 16. If you believe a child has given
                    us data, contact us and we will remove it.
                </p>

                <h2>Changes to this policy</h2>
                <p>
                    We may update this policy as the site grows. When we do, we will
                    revise the &ldquo;Last updated&rdquo; date at the top of this page.
                </p>

                <h2>Contact</h2>
                <p>
                    Questions about your data? Email{" "}
                    <a href="mailto:hello@madbrain.dev">hello@madbrain.dev</a> or use our{" "}
                    <Link href="/contact">contact page</Link>.
                </p>
            </LegalShell>
        </>
    )
}
