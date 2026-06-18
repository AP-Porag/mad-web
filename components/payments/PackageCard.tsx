// components/payments/PackageCard.tsx
import { type JSX } from "react"

import { ArrowRight, Check } from "lucide-react"

import { cn } from "@/lib/utils"
import { maxSetupFor, type HostingPackage } from "@/content/hostingPackages"

interface PackageCardProps {
    pkg: HostingPackage
    showCta?: boolean
    onSelect?: () => void
}

export default function PackageCard({
    pkg,
    showCta = true,
    onSelect,
}: PackageCardProps): JSX.Element {
    const maxSetup = maxSetupFor(pkg.id)

    return (
        <article
            className={cn(
                "relative flex flex-col rounded-xl border bg-background p-6 sm:p-8",
                pkg.highlight ? "border-accent ring-1 ring-accent" : "border-border",
            )}
            aria-label={`${pkg.name} plan`}
        >
            {pkg.badge ? (
                <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-medium uppercase tracking-wider text-white">
                    {pkg.badge}
                </span>
            ) : null}

            {pkg.savingsLabel ? (
                <span
                    className={cn(
                        "absolute -top-3 right-6 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider",
                        pkg.highlight
                            ? "bg-accent text-white"
                            : "bg-accent/10 text-accent ring-1 ring-accent/20",
                    )}
                >
                    {pkg.savingsLabel}
                </span>
            ) : null}

            <header>
                <h3 className="font-mono text-lg font-semibold tracking-tight text-foreground">{pkg.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{pkg.tagline}</p>
            </header>

            <div className="mt-6 flex items-baseline gap-1">
                <span className="font-mono text-4xl font-semibold tracking-tight text-foreground">
                    ${pkg.monthlyPrice}
                </span>
                <span className="text-sm font-medium text-muted-foreground">/mo</span>
            </div>
            <p className="mt-2 text-sm font-medium text-foreground">{pkg.billingLabel}</p>

            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {pkg.savingsNote ? (
                    <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
                        <span className="text-xs font-medium text-accent">{pkg.savingsNote}</span>
                    </li>
                ) : null}
                <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                    <span>{pkg.cancelTerms}</span>
                </li>
                <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                    <span>{maxSetup === 0 ? "All setup included free" : `Setup $0–$${maxSetup} one-time`}</span>
                </li>
            </ul>

            {showCta ? (
                <div className="mt-auto pt-8">
                    <button
                        type="button"
                        onClick={onSelect}
                        className={cn(
                            "inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                            pkg.highlight
                                ? "bg-accent text-white hover:bg-accent/90"
                                : "border border-border bg-background text-foreground hover:border-accent hover:text-accent",
                        )}
                    >
                        {pkg.ctaLabel}
                        <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                </div>
            ) : null}
        </article>
    )
}
