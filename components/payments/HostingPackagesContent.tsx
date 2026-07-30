// components/payments/HostingPackagesContent.tsx
import { type JSX, type ReactNode } from "react"

import {
  Activity,
  BadgeCheck,
  CalendarClock,
  Check,
  Clock,
  Gauge,
  Globe,
  History,
  Info,
  Lock,
  Repeat,
  Rocket,
  Server,
  Settings,
  Wrench,
  Zap,
  type LucideIcon, ArrowLeft,
} from "lucide-react"

import PackageCard from "@/components/payments/PackageCard"
import PlanSelector from "@/components/payments/PlanSelector"
import PlanComparison from "@/components/payments/PlanComparison"
import {
  ACCOUNT_BENEFITS,
  BACKUP_COPY,
  BASE_SERVICES,
  COMPLIANCE_NOTE,
  DISCOUNT_TIERS,
  FAQS,
  HOW_IT_WORKS,
  PAGE_INTRO,
  PLAN_DEFAULTS,
  PRICING_PLANS,
  READING_MINUTES,
  RENEWAL_NOTICE,
  SETUP_ADDONS,
  SETUP_EXPLAINED,
  UPFRONT_RATIONALE,
  WHATS_NOT_INCLUDED,
  type PlanId,
} from "@/content/hostingPackages"
import Link from "next/link";

interface HostingPackagesContentProps {
  banner?: ReactNode
  clientName?: string
  projectName?: string
  clientToken?: string
  prefillWhatsapp?: string
  prefillEmail?: string
  accountLinkToken?: string
}

const ICONS: Record<string, LucideIcon> = {
  server: Server,
  rocket: Rocket,
  globe: Globe,
  lock: Lock,
  shield: BadgeCheck,
  history: History,
  calendarClock: CalendarClock,
  activity: Activity,
  gauge: Gauge,
  wrench: Wrench,
  settings: Settings,
  badgeCheck: BadgeCheck,
  repeat: Repeat,
  zap: Zap,
}

function Glyph({ name, className }: { name: string; className: string }): JSX.Element | null {
  const Icon = ICONS[name]
  if (!Icon) return null
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />
}

export default function HostingPackagesContent({
  banner,
  clientName,
    projectName,
  clientToken,
  prefillWhatsapp,
  prefillEmail,
                                                 accountLinkToken
}: HostingPackagesContentProps): JSX.Element {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Header / banner */}
      {banner ?? (
        <header className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-wider text-accent">For Mad Brain clients</p>
          <h1 className="mt-3 font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Managed hosting &amp; maintenance<span className="text-accent">.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            For clients with a shipped project. This isn&apos;t just hosting space — it&apos;s a fully
            managed cloud environment where we handle the technical side for you. {PAGE_INTRO}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
            <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            {READING_MINUTES} min read
          </p>
        </header>
      )}

      {/* Plans at a glance */}
      <section className="mt-12" aria-label="Plans at a glance">
        <div className="grid gap-6 md:grid-cols-3">
          {PRICING_PLANS.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} showCta={false} />
          ))}
        </div>
        <div className="mt-6 text-center">
          <a
            href="#choose"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            Build your plan below &darr;
          </a>
        </div>
      </section >

      <PlanComparison clientName={clientName} projectName={projectName} />

      {/* How pricing works */}
      < section className="mt-20 grid gap-10 lg:grid-cols-2" aria-label="How pricing works" >
        <div>
          <h2 className="font-mono text-2xl font-semibold tracking-tight text-foreground">
            Why the long-term plans are paid upfront
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{UPFRONT_RATIONALE}</p>
          <div className="mt-6 flex items-start gap-3 rounded-lg border border-border bg-muted/40 p-4">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-sm leading-relaxed text-muted-foreground">{RENEWAL_NOTICE}</p>
          </div>
        </div>
        <div>
          <h2 className="font-mono text-2xl font-semibold tracking-tight text-foreground">
            How the discount works
          </h2>
          <ul className="mt-4 space-y-4">
            {DISCOUNT_TIERS.map((tier) => (
              <li key={tier.plan} className="rounded-lg border border-border p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-sm font-semibold text-foreground">{tier.plan}</span>
                  <span className="text-sm font-medium text-accent">{tier.discount}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{tier.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section >

      {/* Setup explained per plan */}
      < section className="mt-20" aria-label="What setup costs on each plan" >
        <h2 className="font-mono text-2xl font-semibold tracking-tight text-foreground">
          What setup costs on each plan
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Setting up your software is real, one-time work. How much of it is on us depends on how long you
          commit. The longer the commitment, the more is free.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {SETUP_EXPLAINED.map((item) => (
            <div key={item.plan} className="rounded-xl border border-border p-5">
              <h3 className="font-mono text-sm font-semibold text-foreground">{item.plan}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </section >

      {/* Base services — free every plan */}
      < section className="mt-20" aria-label="What's included free in every plan" >
        <h2 className="font-mono text-2xl font-semibold tracking-tight text-foreground">
          Your base managed environment — free on every plan
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          No matter which plan you pick, every project gets the full managed setup.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BASE_SERVICES.map((item) => (
            <div key={item.title} className="rounded-xl border border-border p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted/40">
                <Glyph name={item.iconName} className="h-5 w-5 text-muted-foreground" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </section >

      {/* Backup logic */}
      < section className="mt-16 grid gap-6 lg:grid-cols-2" aria-label="Backups" >
        <div className="rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold text-foreground">{BACKUP_COPY.weeklyTitle}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{BACKUP_COPY.weeklyBody}</p>
        </div>
        <div className="rounded-xl border border-accent/40 bg-accent/[0.04] p-6">
          <h3 className="text-base font-semibold text-foreground">{BACKUP_COPY.dailyTitle}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{BACKUP_COPY.dailyBody}</p>
          <p className="mt-3 rounded-lg border border-border bg-background p-3 text-xs leading-relaxed text-muted-foreground">
            {BACKUP_COPY.dailyCondition}
          </p>
        </div>
      </section >

      {/* Advanced features (informational) */}
      < section className="mt-20" aria-label="Advanced features" >
        <h2 className="font-mono text-2xl font-semibold tracking-tight text-foreground">
          Advanced features your app inherits
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Built in using trusted platforms on their free developer tiers — each running under your own
          account. Pick exactly what you want in the selector below.
        </p>
        {
          (["essentials", "premium"] as const).map((tier) => (
            <div key={tier} className="mt-8">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {tier === "essentials" ? "Essentials" : "Premium"}
              </p>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {SETUP_ADDONS.filter((a) => a.tier === tier).map((addOn) => (
                  <div key={addOn.id} className="rounded-xl border border-border p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-foreground">{addOn.name}</h3>
                      <span className="shrink-0 rounded-full border border-border px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {addOn.platform}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{addOn.benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          ))
        }
      </section >

      {/* What's on by default per plan */}
      < section className="mt-20" aria-label="What's on by default" >
        <h2 className="font-mono text-2xl font-semibold tracking-tight text-foreground">
          What&apos;s on by default
        </h2>
        <div className="mt-8 space-y-4">
          {PLAN_DEFAULTS.map((plan) => (
            <div key={plan.plan} className="rounded-xl border border-border p-5">
              <h3 className="font-mono text-sm font-semibold text-foreground">{plan.plan}</h3>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex gap-2">
                  <dt className="shrink-0 font-medium text-foreground">Free &amp; on:</dt>
                  <dd className="text-muted-foreground">{plan.freeAndOn}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="shrink-0 font-medium text-foreground">Pre-selected:</dt>
                  <dd className="text-muted-foreground">{plan.preSelectedPaid}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <dd className="font-medium text-foreground">{plan.maxSetupLabel}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section >

      {/* THE SELECTOR */}
      < section id="choose" className="mt-20 scroll-mt-24" aria-label="Build your plan" >
        <h2 className="font-mono text-2xl font-semibold tracking-tight text-foreground">Build your plan</h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Pick a plan, adjust your add-ons, and send us your choice. Your totals update as you go. No payment
          happens here.
        </p>
        <div className="mt-8">
          <PlanSelector
            clientName={clientName}
            clientToken={clientToken}
            prefillWhatsapp={prefillWhatsapp}
            prefillEmail={prefillEmail}
            defaultPlan={"flexible" satisfies PlanId}
          />
        </div>
      </section >

      {/* Why your own accounts */}
      < section className="mt-20" aria-label="Why you keep your own accounts" >
        <h2 className="font-mono text-2xl font-semibold tracking-tight text-foreground">
          Why these run on your own accounts
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {ACCOUNT_BENEFITS.map((benefit) => (
            <div key={benefit.title} className="rounded-xl border border-border p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-muted/40">
                <Glyph name={benefit.iconName} className="h-5 w-5 text-accent" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-foreground">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section >

      {/* Compliance note */}
      < section className="mt-16" aria-label="Account setup and cost policy" >
        <div className="rounded-xl border border-border bg-muted/40 p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h2 className="text-base font-semibold text-foreground">{COMPLIANCE_NOTE.heading}</h2>
              <div className="mt-3 space-y-3">
                {COMPLIANCE_NOTE.body.map((paragraph, index) => (
                  <p key={index} className="text-sm leading-relaxed text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section >

      {/* What's not included */}
      < section className="mt-16" aria-label="What's not included" >
        <h2 className="font-mono text-2xl font-semibold tracking-tight text-foreground">What&apos;s not included</h2>
        <ul className="mt-6 space-y-3">
          {WHATS_NOT_INCLUDED.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </section >

      {/* How it works */}
      < section className="mt-16" aria-label="How to get started" >
        <h2 className="font-mono text-2xl font-semibold tracking-tight text-foreground">How to get started</h2>
        <ol className="mt-6 space-y-4">
          {HOW_IT_WORKS.map((step, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-medium text-white">
                {index + 1}
              </span>
              <span className="text-sm leading-relaxed text-muted-foreground">{step}</span>
            </li>
          ))}
        </ol>
      </section >

      {/* FAQ — native details, no JS needed */}
      < section className="mt-16" aria-label="Frequently asked questions" >
        <h2 className="font-mono text-2xl font-semibold tracking-tight text-foreground">Questions</h2>
        <div className="mt-6 divide-y divide-border overflow-hidden rounded-xl border border-border">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-medium text-foreground transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent">
                {faq.question}
                <span
                  className="ml-2 shrink-0 text-muted-foreground transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section >

      {/* Back to account — only rendered when a token is passed (i.e. on the renew view) */}
      {accountLinkToken ? (
          <div className="mt-12 text-center">
            <Link
                href={`/hosting-packages/${accountLinkToken}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              View your current plan &amp; invoices
            </Link>
          </div>
      ) : null}

      {/* Closing */}
      <p className="mt-10 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
        <Check className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} aria-hidden="true" />
        Your software, hosted and managed end to end by Mad Brain.
      </p>
    </div >
  )
}
