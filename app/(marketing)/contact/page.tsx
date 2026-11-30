// app/(marketing)/contact/page.tsx
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Calendar, Mail } from "lucide-react"
import { Linkedin } from "iconoir-react"

import { Button } from "@/components/ui/button"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { JsonLd } from "@/components/shared/JsonLd"
import { ContactForm } from "@/components/contact/ContactForm"
import {
    buildOrganizationJsonLd,
    buildBreadcrumbJsonLd,
    buildFaqJsonLd,
} from "@/lib/seo"
import { SITE } from "@/lib/site"

type Faq = { question: string; answer: string }

const CONTACT_EMAIL = "hello@madbrain.dev"

const FAQS: Faq[] = [
    {
        question: "What happens after I send this?",
        answer:
            "We read it ourselves — no autoresponder. You get a reply within 24 hours, usually with a few questions and a scoped estimate.",
    },
    {
        question: "How fast do you reply?",
        answer:
            "Within 24 hours, often sooner. Most projects start within 1–2 weeks of the first call.",
    },
    {
        question: "Do you sign NDAs?",
        answer:
            "Yes. Send us yours, or we'll provide a mutual NDA before you share anything sensitive.",
    },
    {
        question: "Do you work in my time zone?",
        answer:
            "We work across 15+ countries and overlap with US, UK, EU, and Australian business hours.",
    },
]

export function generateMetadata(): Metadata {
    return {
        title: "Contact — start your project",
        description:
            "Tell us what you're building. We reply within 24 hours — straight to your inbox, no CRM autoresponders, no spam.",
        alternates: { canonical: "/contact" },
        openGraph: {
            type: "website",
            url: `${SITE.url}/contact`,
            title: "Contact — start your project — Mad Brain",
            description:
                "Tell us what you're building. We reply within 24 hours — straight to your inbox.",
            images: [
                { url: "/og/og-contact.webp", width: 1200, height: 630, alt: "Mad Brain" },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: "Contact — start your project — Mad Brain",
            description:
                "Tell us what you're building. We reply within 24 hours — straight to your inbox.",
            images: ["/og/og-contact.webp"],
        },
    }
}

const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE.url}/contact#contactpage`,
    url: `${SITE.url}/contact`,
    name: "Contact Mad Brain",
    description:
        "Start a custom software project with Mad Brain. We reply within 24 hours.",
    mainEntity: {
        "@type": "Organization",
        name: "Mad Brain",
        url: SITE.url,
        contactPoint: {
            "@type": "ContactPoint",
            email: CONTACT_EMAIL,
            contactType: "sales",
            availableLanguage: ["en"],
        },
    },
}

export default function ContactPage(): React.JSX.Element {
    return (
        <main className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <JsonLd id="contact-org" data={buildOrganizationJsonLd()} />
            <JsonLd id="contact-contactpage" data={contactPageJsonLd} />
            <JsonLd
                id="contact-breadcrumb"
                data={buildBreadcrumbJsonLd([
                    { name: "Home", url: SITE.url },
                    { name: "Contact", url: `${SITE.url}/contact` },
                ])}
            />
            <JsonLd id="contact-faq" data={buildFaqJsonLd(FAQS)} />

            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                <section aria-labelledby="contact-heading" className="lg:pt-2">
                    <h1
                        id="contact-heading"
                        className="font-mono text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
                    >
                        Tell us about your project<span className="text-accent">.</span>
                    </h1>
                    <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
                        We respond within 24 hours. Most projects start within 1–2 weeks.
                    </p>

                    <div className="mt-10 space-y-8">
                        {/* Email section */}
                        <div className="flex items-start gap-4">
                            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground">
                                <Mail aria-hidden="true" className="size-5" strokeWidth={1.5} />
                            </span>
                            <div>
                                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                    Email us
                                </p>
                                <a
                                    href={`mailto:${CONTACT_EMAIL}`}
                                    className="mt-1 inline-block rounded-sm text-base font-medium text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                                >
                                    {CONTACT_EMAIL}
                                </a>
                            </div>
                        </div>

                        {/* Calendar section */}
                        <div className="flex items-start gap-4">
                            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground">
                                <Calendar aria-hidden="true" className="size-5" strokeWidth={1.5} />
                            </span>
                            <div>
                                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                    Prefer to talk?
                                </p>
                                <Button asChild variant="outline" size="sm" className="mt-2">
                                    <Link href="/book">
                                        Book a 30-minute call
                                        <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
                                    </Link>
                                </Button>
                            </div>
                        </div>

                        {/* LinkedIn section */}
                        <div className="flex items-start gap-4">
                            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground">
                                <Linkedin aria-hidden="true" className="size-5" />
                            </span>
                            <div>
                                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                    Prefer messaging?
                                </p>
                                <a
                                    href={SITE.social?.linkedin || "https://linkedin.com/company/madbrain"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-1 inline-block rounded-sm text-base font-medium text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                                >
                                    Reach us on LinkedIn
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                <section aria-labelledby="form-heading">
                    <h2 id="form-heading" className="sr-only">
                        Project inquiry form
                    </h2>
                    <ContactForm />
                    <p className="mt-4 text-sm text-muted-foreground">
                        Your info goes straight to our inbox. No CRM autoresponders. No spam.
                    </p>
                </section>
            </div>

            <section
                aria-labelledby="faq-heading"
                className="mt-20 border-t border-border pt-12 sm:mt-24"
            >
                <h2
                    id="faq-heading"
                    className="font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
                >
                    What happens next
                </h2>
                <Accordion type="single" collapsible className="mt-6 max-w-2xl">
                    {FAQS.map((faq, i) => (
                        <AccordionItem key={faq.question} value={`faq-${i}`}>
                            <AccordionTrigger className="text-left text-base font-medium text-foreground">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </section>
        </main>
    )
}