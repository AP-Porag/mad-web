// components/payments/PaymentInstructions.tsx
"use client"

import { useState, type JSX } from "react"

import { Check, Copy, ExternalLink, ShieldCheck } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import type { PaymentConfig } from "@/lib/payments"

interface PaymentInstructionsProps {
    config: PaymentConfig
    invoiceReference: string
    amountDue: number | null
}

export default function PaymentInstructions({
    config,
    invoiceReference,
    amountDue,
}: PaymentInstructionsProps): JSX.Element {
    const [copiedKey, setCopiedKey] = useState<string | null>(null)

    async function copy(key: string, value: string): Promise<void> {
        try {
            await navigator.clipboard.writeText(value)
            setCopiedKey(key)
            toast.success("Copied")
            window.setTimeout(() => setCopiedKey(null), 1500)
        } catch {
            toast.error("Couldn't copy — please copy it manually.")
        }
    }

    return (
        <div className="rounded-2xl border border-border bg-background p-6 sm:p-8">
            <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/40">
                    <ShieldCheck className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                    <h2 className="text-lg font-semibold text-foreground">{config.title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{config.intro}</p>
                </div>
            </div>

            {/* Invoice reference + amount — always shown */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-border p-4">
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Invoice reference</p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                        <span className="font-mono text-sm font-semibold text-foreground">{invoiceReference}</span>
                        <button
                            type="button"
                            onClick={() => void copy("ref", invoiceReference)}
                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                            aria-label="Copy invoice reference"
                        >
                            {copiedKey === "ref" ? (
                                <Check className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                            ) : (
                                <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                            )}
                            Copy
                        </button>
                    </div>
                </div>
                {amountDue !== null ? (
                    <div className="rounded-lg border border-border p-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Amount due</p>
                        <p className="mt-1 font-mono text-sm font-semibold text-foreground">${amountDue} USD</p>
                    </div>
                ) : null}
            </div>

            {/* Wire transfer fields */}
            {config.kind === "wire" ? (
                <dl className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-border">
                    {config.wireFields.map((field) => (
                        <div key={field.label} className="flex items-center justify-between gap-3 px-4 py-3">
                            <div className="min-w-0">
                                <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                    {field.label}
                                </dt>
                                <dd className="mt-0.5 truncate font-mono text-sm text-foreground">{field.value}</dd>
                            </div>
                            {field.copyable ? (
                                <button
                                    type="button"
                                    onClick={() => void copy(field.label, field.value)}
                                    className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                                    aria-label={`Copy ${field.label}`}
                                >
                                    {copiedKey === field.label ? (
                                        <Check className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                                    ) : (
                                        <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                                    )}
                                </button>
                            ) : null}
                        </div>
                    ))}
                </dl>
            ) : null}

            {/* PayPal */}
            {config.kind === "paypal" && config.paypalUrl ? (
                <a
                    href={config.paypalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                    Pay with PayPal
                    <ExternalLink className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
            ) : null
            }

            {/* Future checkout */}
            {
                config.kind === "checkout" && config.checkoutNote ? (
                    <p className="mt-4 rounded-lg border border-border bg-muted/40 p-4 text-sm leading-relaxed text-muted-foreground">
                        {config.checkoutNote}
                    </p>
                ) : null
            }

            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{config.reassurance}</p>
        </div >
    )
}