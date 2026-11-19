// components/payments/PlanSelector.tsx
"use client"

import { useMemo, useState, type JSX } from "react"

import { ArrowRight, ChevronDown, Mail, Send } from "lucide-react"
import { toast } from "sonner"

import { Honeypot } from "@/components/shared/Honeypot"
import { Turnstile } from "@/components/shared/Turnstile"
import { useBotProtection } from "@/components/shared/useBotProtection"
import { BOT_ACTIONS, getBotErrorMessage } from "@/lib/bot-protection-shared"
import { cn } from "@/lib/utils"
import {
    ALL_ADDON_IDS,
    BACKUP_COPY,
    MADBRAIN_CONTACT,
    PRICING_PLANS,
    SETUP_ADDONS,
    addOnCost,
    computeSetup,
    getPlan,
    isAddOnFreeOn,
    maxSetupFor,
    type PlanId,
} from "@/content/hostingPackages"

type ContactMethod = "whatsapp" | "email" | "both"

interface PlanSelectorProps {
    clientName?: string
    clientToken?: string
    prefillWhatsapp?: string
    prefillEmail?: string
    defaultPlan?: PlanId
}

function buildSummary(
    plan: PlanId,
    selectedIds: string[],
    setupTotal: number,
    clientName?: string,
): string {
    const p = getPlan(plan)
    const lines: string[] = []
    lines.push(clientName ? `Hi, this is ${clientName}.` : "Hi Mad Brain,")
    lines.push(`I'd like the ${p.name} managed hosting plan ($${p.monthlyPrice}/mo, ${p.billingLabel}).`)
    const kept = SETUP_ADDONS.filter((a) => selectedIds.includes(a.id))
    if (kept.length > 0) {
        lines.push("")
        lines.push("Add-ons I want:")
        for (const addOn of kept) {
            const cost = addOnCost(addOn, plan)
            lines.push(`• ${addOn.name} — ${cost === 0 ? "Free" : `$${cost}`}`)
        }
    }
    lines.push("")
    lines.push(`One-time setup total: ${setupTotal === 0 ? "$0 (included)" : `$${setupTotal}`}`)
    lines.push(`Monthly: $${p.monthlyPrice}`)
    lines.push("Please send me the invoice. Thanks!")
    return lines.join("\n")
}

export default function PlanSelector({
    clientName,
    clientToken,
    prefillWhatsapp,
    prefillEmail,
    defaultPlan = "flexible",
}: PlanSelectorProps): JSX.Element {
    const [plan, setPlan] = useState<PlanId>(defaultPlan)
    const [selected, setSelected] = useState<string[]>([...ALL_ADDON_IDS])
    const [open, setOpen] = useState<boolean>(false)
    const [method, setMethod] = useState<ContactMethod | null>(null)
    const [whatsapp, setWhatsapp] = useState<string>(prefillWhatsapp ?? "")
    const [email, setEmail] = useState<string>(prefillEmail ?? "")
    const [sending, setSending] = useState<boolean>(false)
    const bot = useBotProtection(BOT_ACTIONS.hosting)

    const setupTotal = useMemo(() => computeSetup(plan, selected), [plan, selected])
    const maxSetup = useMemo(() => maxSetupFor(plan), [plan])
    const monthly = getPlan(plan).monthlyPrice
    const dailyOn = selected.includes("daily-backup")

    function toggleAddOn(id: string): void {
        setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
    }

    function contactValid(): boolean {
        if (method === "whatsapp") return whatsapp.trim().length > 4
        if (method === "email") return /\S+@\S+\.\S+/.test(email)
        if (method === "both") return whatsapp.trim().length > 4 && /\S+@\S+\.\S+/.test(email)
        return false
    }

    async function handleSend(): Promise<void> {
        if (!method || !contactValid()) {
            toast.error("Please choose how to reach you and fill in the details.")
            return
        }
        setSending(true)
        const summary = buildSummary(plan, selected, setupTotal, clientName)

        // Fire the notification (email + Telegram) in the background. Always
        // degrade gracefully — the user sees success regardless.
        try {
            const botFields = await bot.collect()
            const res = await fetch("/api/hosting-select", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...botFields,
                    clientToken,
                    clientName,
                    plan,
                    monthly,
                    setupTotal,
                    selected,
                    method,
                    whatsapp: method !== "email" ? whatsapp : undefined,
                    email: method !== "whatsapp" ? email : undefined,
                }),
            })
            bot.reset()
            // A failed spam check is the one error we surface — otherwise the email-only path would silently go nowhere.
            const botMessage = res.ok ? null : getBotErrorMessage(await res.json().catch(() => null))
            if (botMessage) {
                setSending(false)
                toast.error(botMessage)
                return
            }
        } catch {
            // Ignore — selection still proceeds via WhatsApp/email below.
            bot.reset()
        }

        if (method === "whatsapp" || method === "both") {
            const url = `https://wa.me/${MADBRAIN_CONTACT.whatsappNumber}?text=${encodeURIComponent(summary)}`
            window.open(url, "_blank", "noopener,noreferrer")
        }

        setSending(false)
        toast.success("Sent — we'll send your invoice shortly.")
    }

    return (
        <div className="rounded-2xl border border-border bg-background p-6 sm:p-8">
            {/* Step 1 — Plan */}
            <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Step 1</p>
                <h3 className="mt-1 text-lg font-semibold text-foreground">Choose your plan</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {PRICING_PLANS.map((option) => {
                        const active = option.id === plan
                        return (
                            <button
                                key={option.id}
                                type="button"
                                onClick={() => setPlan(option.id)}
                                aria-pressed={active}
                                className={cn(
                                    "relative rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                                    active ? "border-accent ring-1 ring-accent" : "border-border hover:border-accent/50",
                                )}
                            >
                                {option.badge ? (
                                    <span className="absolute -top-2.5 left-3 rounded-full bg-accent px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white">
                                        {option.badge}
                                    </span>
                                ) : null}

                                {option.savingsLabel ? (
                                    <span
                                        className={cn(
                                            "absolute -top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider",
                                            option.highlight
                                                ? "bg-accent text-white"
                                                : "bg-accent/10 text-accent ring-1 ring-accent/20",
                                        )}
                                    >
                    {option.savingsLabel}
                </span>
                                ) : null}
                                <span className="block font-mono text-sm font-semibold text-foreground">{option.name}</span>
                                <span className="mt-1 block">
                                    <span className="font-mono text-2xl font-semibold text-foreground">${option.monthlyPrice}</span>
                                    <span className="text-xs text-muted-foreground">/mo</span>
                                </span>
                                <span className="mt-1 block text-xs text-muted-foreground">{option.billingLabel}</span>
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Step 2 — Setup, total row + accordion */}
            <div className="mt-8 border-t border-border pt-6">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Step 2</p>
                <h3 className="mt-1 text-lg font-semibold text-foreground">Your setup &amp; total</h3>

                {/* Total row */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-muted/40 p-4">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Setup (one-time)
                        </p>
                        <p className="mt-0.5 flex items-baseline gap-2">
                            <span className="font-mono text-2xl font-semibold text-foreground">
                                {setupTotal === 0 ? "$0" : `$${setupTotal}`}
                            </span>
                            {setupTotal < maxSetup ? (
                                <span className="font-mono text-sm text-muted-foreground line-through">${maxSetup}</span>
                            ) : null}
                            {setupTotal === 0 ? (
                                <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                                    Included
                                </span>
                            ) : null}
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Monthly</p>
                        <p className="mt-0.5">
                            <span className="font-mono text-2xl font-semibold text-foreground">${monthly}</span>
                            <span className="text-xs text-muted-foreground">/mo</span>
                        </p>
                    </div>
                </div>

                {/* Accordion toggle + directions */}
                <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    aria-expanded={open}
                    className="mt-3 flex w-full items-center justify-between rounded-lg border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                    See &amp; adjust what&apos;s included
                    <ChevronDown
                        className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
                        strokeWidth={1.5}
                        aria-hidden="true"
                    />
                </button>

                {open ? (
                    <div className="mt-3 rounded-xl border border-border p-4">
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            Everything is switched on by default. Untick anything you don&apos;t need — your setup total
                            updates instantly, so you only ever pay for what you keep. Each line shows what it costs and
                            what it does.
                        </p>
                        {plan === "annual" ? (
                            <p className="mt-2 text-sm font-medium text-accent">
                                Essentials are free on this plan and stay on at no cost. You only pay for any Premium add-ons
                                you keep.
                            </p>
                        ) : null}
                        {plan === "biennial" ? (
                            <p className="mt-2 text-sm font-medium text-accent">
                                Everything&apos;s free on this plan. Adjust freely — your setup total stays $0.
                            </p>
                        ) : null}

                        {(["essentials", "premium"] as const).map((tier) => (
                            <div key={tier} className="mt-5">
                                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                    {tier === "essentials" ? "Essentials" : "Premium"}
                                </p>
                                <ul className="mt-2 space-y-2">
                                    {SETUP_ADDONS.filter((a) => a.tier === tier).map((addOn) => {
                                        const isOn = selected.includes(addOn.id)
                                        const free = isAddOnFreeOn(addOn, plan)
                                        const cost = addOnCost(addOn, plan)
                                        return (
                                            <li key={addOn.id}>
                                                <label
                                                    className={cn(
                                                        "flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors",
                                                        isOn ? "border-border" : "border-border/60 bg-muted/30",
                                                    )}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={isOn}
                                                        onChange={() => toggleAddOn(addOn.id)}
                                                        className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-accent,#FF5500)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                                                        aria-describedby={`addon-${addOn.id}-desc`}
                                                    />
                                                    <span className="min-w-0 flex-1">
                                                        <span className="flex items-center justify-between gap-2">
                                                            <span
                                                                className={cn(
                                                                    "text-sm font-medium",
                                                                    isOn ? "text-foreground" : "text-muted-foreground line-through",
                                                                )}
                                                            >
                                                                {addOn.name}
                                                            </span>
                                                            <span
                                                                className={cn(
                                                                    "shrink-0 rounded-full px-2 py-0.5 text-xs font-medium transition-colors",
                                                                    free
                                                                        ? "bg-accent/10 text-accent"
                                                                        : isOn
                                                                            ? "border border-border text-foreground"
                                                                            : "text-muted-foreground",
                                                                )}
                                                            >
                                                                {free ? "Free" : `$${cost}`}
                                                            </span>
                                                        </span>
                                                        <span
                                                            id={`addon-${addOn.id}-desc`}
                                                            className="mt-0.5 block text-xs leading-relaxed text-muted-foreground"
                                                        >
                                                            {addOn.platform} — {addOn.benefit}
                                                        </span>
                                                        {addOn.isBackup ? (
                                                            <span className="mt-1 block text-xs italic text-muted-foreground">
                                                                {isOn ? BACKUP_COPY.selectedNote : BACKUP_COPY.deselectedNote}
                                                            </span>
                                                        ) : null}
                                                    </span>
                                                </label>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </div>
                        ))}

                        {!dailyOn ? (
                            <p className="mt-4 rounded-lg bg-muted/40 p-3 text-xs leading-relaxed text-muted-foreground">
                                Daily backup is off, so the free <strong className="font-medium">weekly backup</strong> stays
                                on automatically. You&apos;re never without backups.
                            </p>
                        ) : null}
                    </div>
                ) : null}
            </div>

            {/* Step 3 — Send */}
            <div className="mt-8 border-t border-border pt-6">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Step 3</p>
                <h3 className="mt-1 text-lg font-semibold text-foreground">Send us your choice</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                    No payment happens here. We&apos;ll send an invoice to confirm.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                    {(["whatsapp", "email", "both"] as const).map((opt) => (
                        <button
                            key={opt}
                            type="button"
                            onClick={() => setMethod(opt)}
                            aria-pressed={method === opt}
                            className={cn(
                                "rounded-lg border px-4 py-2 text-sm font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                                method === opt
                                    ? "border-accent text-accent"
                                    : "border-border text-foreground hover:border-accent/50",
                            )}
                        >
                            {opt === "both" ? "Both" : opt}
                        </button>
                    ))}
                </div>

                {method === "whatsapp" || method === "both" ? (
                    <div className="mt-4">
                        <label htmlFor="ps-whatsapp" className="text-sm font-medium text-foreground">
                            Your WhatsApp number
                        </label>
                        <input
                            id="ps-whatsapp"
                            type="tel"
                            inputMode="tel"
                            value={whatsapp}
                            onChange={(e) => setWhatsapp(e.target.value)}
                            placeholder="Country code first, e.g. 447700900123"
                            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                        />
                    </div>
                ) : null}

                {method === "email" || method === "both" ? (
                    <div className="mt-4">
                        <label htmlFor="ps-email" className="text-sm font-medium text-foreground">
                            Your email
                        </label>
                        <input
                            id="ps-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@company.com"
                            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                        />
                    </div>
                ) : null}

                {(prefillWhatsapp || prefillEmail) && method ? (
                    <p className="mt-2 text-xs text-muted-foreground">
                        Pre-filled from your details — edit if this isn&apos;t the best way to reach you.
                    </p>
                ) : null}

                <Honeypot id="ps-website" onMount={bot.honeypot} />
                <Turnstile {...bot.turnstileProps} className="mt-4" />

                <button
                    type="button"
                    onClick={() => void handleSend()}
                    disabled={sending}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-60 sm:w-auto"
                >
                    {method === "email" ? (
                        <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                        <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    )}
                    {sending ? "Sending…" : "Send my choice"}
                    {!sending ? <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> : null}
                </button>
            </div>
        </div>
    )
}
