// app/(internal)/hosting-packages/[clientToken]/page.tsx
import { type JSX } from "react"
import { type Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { format } from "date-fns"
import {ArrowRight, CalendarClock, Check, Mail} from "lucide-react"

import HostingPackagesContent from "@/components/payments/HostingPackagesContent"
import PaymentInstructions from "@/components/payments/PaymentInstructions"
import { getClientByToken,getRenewalOffer } from "@/lib/clients"
import { getPaymentConfig } from "@/lib/payments"
import { SITE } from "@/lib/site"
import { cn } from "@/lib/utils"
import type { ClientRecord, SubscriptionStatus, TermRecord } from "@/content/clients"

// Always render fresh so the MongoDB-backed accessor (later) works unchanged.
export const dynamic = "force-dynamic"

interface PageProps {
    params: Promise<{ clientToken: string }>
    searchParams: Promise<{ renew?: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { clientToken } = await params
    const client = await getClientByToken(clientToken)

    const projectName = client?.projectName ?? "your project"
    const title = `${projectName} — Managed hosting & server maintenance plan`

    return {
        title,
        description: "Your personalized Mad Brain managed hosting plan, pricing, and payment details.",
        robots: { index: true, follow: false },
        alternates: { canonical: `${SITE.url}/hosting-packages/${clientToken}` },
        openGraph: {
            title,
            description: "Your personalized Mad Brain managed hosting plan, pricing, and payment details.",
            type: "website",
            images: [
                client
                    ? { url: `${SITE.url}/hosting-packages/${client.token}/og`, width: 1200, height: 630 }
                    : { url: "/og/og-default.webp", width: 1200, height: 630 },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            images: [
                client
                    ? `${SITE.url}/hosting-packages/${client.token}/og`
                    : "/og/og-default.webp",
            ],
        },
    }
}

const STATUS_STYLES: Record<SubscriptionStatus, string> = {
    active: "bg-accent/10 text-accent",
    pending: "border border-border text-foreground",
    paused: "bg-muted text-muted-foreground",
    cancelled: "bg-muted text-muted-foreground",
}

function fmt(iso: string): string {
    return format(new Date(iso), "MMM d, yyyy")
}

function invoiceReferenceFor(client: ClientRecord): string {
    const pending = client.invoices.find((inv) => inv.status === "pending")
    if (pending) return pending.reference
    const year = new Date().getFullYear()
    return `MB-${year}-${client.id.replace(/[^a-z0-9]/gi, "").slice(-4).toUpperCase()}`
}

function amountDueFor(client: ClientRecord, term: TermRecord): number | null {
    const pending = client.invoices.find((inv) => inv.status === "pending")
    if (pending) return pending.amount
    if (term.billingCycle === "monthly") return term.monthlyRate
    return term.monthlyRate * term.termMonths
}

export default async function ClientHostingPage({ params, searchParams }: PageProps): Promise<JSX.Element> {
    const { clientToken } = await params
    const { renew } = await searchParams
    const client = await getClientByToken(clientToken)

    if (!client) notFound()

    const isRenewing = renew !== undefined

    // No active term yet → show the full reading page + selector, personalized & pre-filled.
    if (!client.currentTerm || isRenewing) {
        return (
            <HostingPackagesContent
                clientName={client.firstName}
                projectName={client.projectName}
                clientToken={client.token}
                prefillWhatsapp={client.whatsapp}
                prefillEmail={client.email}
                accountLinkToken={isRenewing ? client.token : undefined}
                banner={
                    <header className="max-w-2xl">
                        <p className="text-xs font-medium uppercase tracking-wider text-accent">Prepared for you</p>
                        <h1 className="mt-3 font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Hi {client.firstName} — this plan is for {client.projectName}
                            <span className="text-accent">.</span>
                        </h1>
                        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                            Take a few minutes to read it through. It&apos;s all here in plain points — no fine print, no
                            surprises — so you can decide with everything in front of you. The longer you commit, the more
                            of the setup you get free.
                        </p>

                        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                            Put simply: we host your software and look after the server it lives
                            on, so you never have to. It stays online, loads fast, stays protected
                            from attacks, and is backed up automatically — and if anything ever
                            breaks, we fix it. No technical headaches, no downtime to chase, no
                            surprise bills — just a fast, safe, always-on system, while you focus
                            on running your business.
                        </p>
                        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
                            <CalendarClock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />6 min read
                        </p>
                    </header>
                }
            />
        )
    }

    // Active term → show the current plan, payment instructions, invoice history.
    const term = client.currentTerm
    const config = getPaymentConfig(client.paymentMethod)
    const invoiceReference = invoiceReferenceFor(client)
    const amountDue = amountDueFor(client, term)

    return (
        <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <header className="max-w-2xl">
                <p className="text-xs font-medium uppercase tracking-wider text-accent">Your account</p>
                <h1 className="mt-3 font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    Hi {client.firstName+' '} — here&apos;s your managed hosting & server maintenance plan for project Blueprint
                    <span className="text-accent">.</span>
                </h1>
                {client.companyName ? (
                    <p className="mt-3 text-sm text-muted-foreground">
                        {client.projectName} · {client.companyName}
                    </p>
                ) : null}
            </header>


            {(() => {
                const offer = getRenewalOffer(client)
                if (!offer) return null
                return (
                    <section className="mt-8" aria-label="Renewal offer">
                        <div className={cn(
                            "flex flex-wrap items-center justify-between gap-4 rounded-xl border p-6",
                            offer.endingSoon ? "border-accent bg-accent/[0.04]" : "border-border",
                        )}>
                            <div>
                                <h2 className="text-base font-semibold text-foreground">{offer.headline}</h2>
                                <p className="mt-1 text-sm text-muted-foreground">{offer.subline}</p>
                            </div>
                            {/*<Link*/}
                            {/*    href="/hosting-packages#choose"*/}
                            {/*    className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"*/}
                            {/*>*/}
                            {/*    See your options*/}
                            {/*    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />*/}
                            {/*</Link>*/}
                            <Link
                                href={`/hosting-packages/${client.token}?renew`}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                            >
                                See your options
                                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                        </div>
                    </section>
                )
            })()}

            {/* Current plan card */}
            <section className="mt-10" aria-label="Your current plan">
                <div className="rounded-2xl border border-border bg-background p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                            <h2 className="font-mono text-lg font-semibold text-foreground">{term.packageName} plan</h2>
                            <p className="mt-1 flex items-baseline gap-2">
                                <span className="font-mono text-3xl font-semibold text-foreground">${term.monthlyRate}</span>
                                <span className="text-sm text-muted-foreground">/mo</span>
                                {term.originalRate > term.monthlyRate ? (
                                    <span className="font-mono text-sm text-muted-foreground line-through">
                                        ${term.originalRate}
                                    </span>
                                ) : null}
                                {term.discountPercent > 0 ? (
                                    <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                                        {term.discountPercent}% off
                                    </span>
                                ) : null}
                            </p>
                        </div>
                        <span
                            className={cn(
                                "rounded-full px-3 py-1 text-xs font-medium capitalize",
                                STATUS_STYLES[term.status],
                            )}
                        >
                            {term.status}
                        </span>
                    </div>

                    <dl className="mt-6 grid gap-4 sm:grid-cols-3">
                        <div>
                            <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Started</dt>
                            <dd className="mt-1 text-sm text-foreground">{fmt(term.startDate)}</dd>
                        </div>
                        <div>
                            <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Term ends</dt>
                            <dd className="mt-1 text-sm text-foreground">{fmt(term.endDate)}</dd>
                        </div>
                        <div>
                            <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Next billing</dt>
                            <dd className="mt-1 text-sm text-foreground">{fmt(term.nextRenewal)}</dd>
                        </div>
                    </dl>

                    {term.setupPaid > 0 ? (
                        <p className="mt-4 text-xs text-muted-foreground">
                            One-time setup paid this term: ${term.setupPaid}.
                        </p>
                    ) : null}
                </div>
            </section>

            {/* Payment instructions */}
            <section className="mt-8" aria-label="Payment instructions">
                <PaymentInstructions config={config} invoiceReference={invoiceReference} amountDue={amountDue} />
            </section>

            {/* Upgrade / change plan */}
            <section className="mt-8" aria-label="Change your plan">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border p-6">
                    <div>
                        <h2 className="text-base font-semibold text-foreground">Need to upgrade or change plan?</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Tell us what you need and we&apos;ll sort it out — no pressure.
                        </p>
                    </div>
                    <Link
                        href={`/contact?client=${encodeURIComponent(client.id)}`}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                        Contact us
                        <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                </div>
            </section>

            {/* Invoice history */}
            {client.invoices.length > 0 ? (
                <section className="mt-8" aria-label="Invoice history">
                    <h2 className="font-mono text-lg font-semibold text-foreground">Billing history</h2>
                    <div className="mt-4 divide-y divide-border overflow-hidden rounded-xl border border-border">
                        {client.invoices.map((inv) => (
                            <div key={inv.reference} className="flex items-center justify-between gap-3 px-5 py-3">
                                <div className="min-w-0">
                                    <p className="font-mono text-sm text-foreground">{inv.reference}</p>
                                    <p className="text-xs text-muted-foreground">{fmt(inv.date)}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-sm text-foreground">${inv.amount}</span>
                                    <span
                                        className={cn(
                                            "rounded-full px-2 py-0.5 text-xs font-medium capitalize",
                                            inv.status === "paid"
                                                ? "bg-green-500/10 text-green-700"
                                                : inv.status === "pending"
                                                    ? "bg-accent/10 text-accent"
                                                    : "bg-muted text-muted-foreground",
                                        )}
                                    >
                                        {inv.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            ) : null}

            {/* Support */}
            <section className="mt-8" aria-label="Support">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-muted/40 p-6">
                    <div>
                        <h2 className="text-base font-semibold text-foreground">Questions about your plan?</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Reply to any invoice, or reach us directly. You&apos;ll always get a real person.
                        </p>
                    </div>
                    <a
                        href="mailto:hello@madbrain.dev"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                        <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                        Email us
                    </a>
                </div>
            </section >

            <p className="mt-10 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
                <Check className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} aria-hidden="true" />
                Your software, hosted and managed end to end by Mad Brain.
            </p>
        </div >
    )
}
