// components/payments/PlanComparison.tsx
"use client"

import { Fragment, type JSX } from "react"

import { Check, Download, Minus } from "lucide-react"
import {
    Document,
    Page,
    Text,
    View,
    StyleSheet,
    Svg,
    Path,
    pdf,
} from "@react-pdf/renderer"

import { cn } from "@/lib/utils"
import {
    PRICING_PLANS,
    maxSetupFor,
    type HostingPackage,
} from "@/content/hostingPackages"

type CellValue = string | boolean

interface ComparisonRow {
    label: string
    hint?: string
    values: Record<string, CellValue>
}

interface ComparisonGroup {
    title: string
    rows: ComparisonRow[]
}

interface PlanComparisonProps {
    clientName?: string
    projectName?: string
}

function buildGroups(): ComparisonGroup[] {
    const price: Record<string, string> = {}
    const billing: Record<string, string> = {}
    const total: Record<string, string> = {}
    const savings: Record<string, string> = {}
    const setup: Record<string, string> = {}
    const commitment: Record<string, string> = {}

    for (const plan of PRICING_PLANS) {
        price[plan.id] = `$${plan.monthlyPrice}`
        billing[plan.id] = plan.billingCycle === "monthly" ? "Every month" : "Once, upfront"
        total[plan.id] =
            plan.billedOnceTotal === null ? "Billed monthly" : `$${plan.billedOnceTotal.toLocaleString()}`
        savings[plan.id] = plan.savingsNote ?? "—"
        const maxSetup = maxSetupFor(plan.id)
        setup[plan.id] = maxSetup === 0 ? "Free" : `$0–$${maxSetup}`
        commitment[plan.id] = plan.cancelTerms
    }

    return [
        {
            title: "Pricing",
            rows: [
                { label: "Monthly price", values: price },
                { label: "How you pay", values: billing },
                { label: "Total to pay", hint: "For committed plans", values: total },
                { label: "You save vs monthly", values: savings },
                { label: "One-time setup", values: setup },
                { label: "Commitment", values: commitment },
            ],
        },
        {
            title: "Managed environment (every plan)",
            rows: [
                { label: "Dedicated server, deployment & config", values: allYes() },
                { label: "SSL, firewall & server hardening", values: allYes() },
                { label: "Monitoring, updates & bug fixing", values: allYes() },
                { label: "Weekly backups", values: allYes() },
            ],
        },
        {
            title: "Added protection & features",
            rows: [
                {
                    label: "Daily off-site backups",
                    hint: "Rolling 3-day history, set up free",
                    values: { flexible: false, annual: true, biennial: true },
                },
                {
                    label: "Reliable email, spam & bot protection",
                    values: { flexible: false, annual: true, biennial: true },
                },
                {
                    label: "Private secure access (Zero Trust)",
                    values: { flexible: false, annual: false, biennial: true },
                },
                {
                    label: "Uptime status page & product analytics",
                    values: { flexible: false, annual: false, biennial: true },
                },
                {
                    label: "Error monitoring & team alerts",
                    values: { flexible: false, annual: false, biennial: true },
                },
            ],
        },
    ]
}

function allYes(): Record<string, boolean> {
    return { flexible: true, annual: true, biennial: true }
}

// ---------------------------------------------------------------------------
// PDF
// ---------------------------------------------------------------------------

const C = {
    ink: "#0A0E1A",
    muted: "#6B7280",
    accent: "#FF5500",
    border: "#E5E1D6",
    soft: "#FAFAF7",
    tint: "#FFF3EC",
}

const s = StyleSheet.create({
    page: { paddingTop: 44, paddingBottom: 44, paddingHorizontal: 40, fontSize: 10, fontFamily: "Helvetica", color: C.ink },
    headerBar: { flexDirection: "row", alignItems: "center", marginBottom: 18 },
    mark: { width: 22, height: 22, borderRadius: 5, backgroundColor: C.accent, color: "#FFFFFF", fontSize: 13, fontFamily: "Helvetica-Bold", textAlign: "center", paddingTop: 4, marginRight: 8 },
    wordmark: { fontSize: 14, fontFamily: "Helvetica-Bold" },
    title: { fontSize: 15, fontFamily: "Helvetica-Bold", marginBottom: 3 },
    sub: { fontSize: 9, color: C.muted, marginBottom: 16 },
    tableWrap: { borderWidth: 1, borderColor: C.border, borderRadius: 6, overflow: "hidden", marginTop: 4 },
    headRow: { flexDirection: "row", backgroundColor: C.soft, borderBottomWidth: 1, borderBottomColor: C.border },
    headCellLabel: { width: "34%", paddingVertical: 8, paddingLeft: 6 },
    headCell: { width: "22%", paddingVertical: 8, textAlign: "center", fontFamily: "Helvetica-Bold", fontSize: 10 },
    headCellHi: { width: "22%", paddingVertical: 8, textAlign: "center", fontFamily: "Helvetica-Bold", fontSize: 10, color: C.accent, backgroundColor: C.tint },
    groupRow: { flexDirection: "row", backgroundColor: C.soft },
    groupLabel: { width: "100%", paddingVertical: 5, paddingLeft: 6, fontSize: 8, fontFamily: "Helvetica-Bold", color: C.muted, letterSpacing: 1 },
    row: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: C.border, minHeight: 24, alignItems: "stretch" },
    cellLabel: { width: "34%", paddingVertical: 6, paddingLeft: 6, paddingRight: 6 },
    cell: { width: "22%", paddingVertical: 7, textAlign: "center", justifyContent: "center", alignItems: "center", flexDirection: "row" },
    cellHi: { width: "22%", paddingVertical: 7, textAlign: "center", justifyContent: "center", alignItems: "center", flexDirection: "row", backgroundColor: C.tint },
    hint: { fontSize: 7, color: C.muted, marginTop: 1 },
    footer: { marginTop: 22, fontSize: 8, color: C.muted, lineHeight: 1.5 },
})

function PdfMark({ on }: { on: boolean }): JSX.Element {
    if (on) {
        return (
            <Svg width={13} height={13} viewBox="0 0 24 24" style={{ marginHorizontal: "auto" }}>
                <Path
                    d="M20 6L9 17l-5-5"
                    stroke="#FF5500"
                    strokeWidth={3}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </Svg>
        )
    }
    return (
        <View style={{ width: 10, height: 2, backgroundColor: "#6B7280", marginHorizontal: "auto", opacity: 0.5 }} />
    )
}

function PdfCell({ value, highlight }: { value: CellValue; highlight: boolean }): JSX.Element {
    if (typeof value === "boolean") {
        return (
            <View style={highlight ? s.cellHi : s.cell}>
                <PdfMark on={value} />
            </View>
        )
    }
    return (
        <Text style={highlight ? s.cellHi : s.cell}>
            <Text style={{ color: C.ink }}>{value}</Text>
        </Text>
    )
}

function ComparisonPdf({
                           groups,
                           clientName,
                           projectName,
                       }: {
    groups: ComparisonGroup[]
    clientName?: string
    projectName?: string
}): JSX.Element {
    return (
        <Document>
            <Page size="A4" style={s.page}>
                <View style={s.headerBar}>
                    <Text style={s.mark}>M</Text>
                    <Text style={s.wordmark}>madbrain.dev</Text>
                </View>

                <Text style={s.title}>Managed hosting & server maintenance — plan comparison</Text>
                <Text style={s.sub}>
                    {clientName ? `Prepared for ${clientName}` : "Prepared for you"}
                    {projectName ? `  ·  ${projectName}` : ""}. Every plan includes the full managed environment. Longer
                    commitments cost less per month and include more, set up free.
                </Text>

                <View style={s.tableWrap}>
                    <View style={s.headRow}>
                        <Text style={s.headCellLabel} />
                        {PRICING_PLANS.map((p) => (
                            <Text key={p.id} style={p.highlight ? s.headCellHi : s.headCell}>
                                {p.name}
                            </Text>
                        ))}
                    </View>

                    {groups.map((group) => (
                        <View key={group.title} wrap={false}>
                            <View style={s.groupRow}>
                                <Text style={s.groupLabel}>{group.title.toUpperCase()}</Text>
                            </View>
                            {group.rows.map((row) => (
                                <View key={row.label} style={s.row}>
                                    <View style={s.cellLabel}>
                                        <Text>{row.label}</Text>
                                        {row.hint ? <Text style={s.hint}>{row.hint}</Text> : null}
                                    </View>
                                    {PRICING_PLANS.map((p) => (
                                        <PdfCell key={p.id} value={row.values[p.id]} highlight={p.highlight} />
                                    ))}
                                </View>
                            ))}
                        </View>
                    ))}
                </View>

                <Text style={s.footer}>
                    Managed by Mad Brain — a custom software development studio. Prices renew at the rate in effect at
                    renewal time; there is no long-term price guarantee beyond your current term. Advanced features run
                    on trusted platforms under your own free-tier accounts — you own your data, with no lock-in.
                </Text>
            </Page>
        </Document>
    )
}

// ---------------------------------------------------------------------------
// On-screen component
// ---------------------------------------------------------------------------

export default function PlanComparison({
                                           clientName,
                                           projectName,
                                       }: PlanComparisonProps): JSX.Element {
    const groups = buildGroups()

    async function handleDownload(): Promise<void> {
        const blob = await pdf(
            <ComparisonPdf groups={groups} clientName={clientName} projectName={projectName} />,
        ).toBlob()
        const url = URL.createObjectURL(blob)
        const link = document.createElement("a")
        link.href = url
        link.download = `madbrain-hosting-plans${projectName ? `-${projectName.replace(/\s+/g, "-").toLowerCase()}` : ""}.pdf`
        link.click()
        URL.revokeObjectURL(url)
    }

    function Cell({ value, highlight }: { value: CellValue; highlight: boolean }): JSX.Element {
        return (
            <td className={cn("px-4 py-3.5 text-center align-middle", highlight && "bg-accent/[0.04]")}>
                {typeof value === "boolean" ? (
                    value ? (
                        <Check className="mx-auto h-[18px] w-[18px] text-accent" strokeWidth={2} aria-label="Included" />
                    ) : (
                        <Minus className="mx-auto h-[18px] w-[18px] text-muted-foreground/50" strokeWidth={2} aria-label="Not included" />
                    )
                ) : (
                    <span className="text-sm font-medium text-foreground">{value}</span>
                )}
            </td>
        )
    }

    return (
        <section className="mt-20" aria-label="Plan comparison">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl">
                    <h2 className="font-mono text-2xl font-semibold tracking-tight text-foreground">
                        Compare the plans
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                        Every plan includes the full managed environment — the server, security, backups, and upkeep.
                        The longer you commit, the lower the monthly price and the more that&apos;s set up for you at no
                        extra cost. Here&apos;s everything side by side.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => void handleDownload()}
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 cursor-pointer bg-accent hover:bg-accent/90 text-white"
                >
                    <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    Download as PDF
                </button>
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-border">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] border-collapse">
                        <thead>
                        <tr className="border-b border-border bg-muted/40">
                            <th className="w-[34%] px-4 py-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                Plan
                            </th>
                            {PRICING_PLANS.map((plan: HostingPackage) => (
                                <th
                                    key={plan.id}
                                    className={cn(
                                        "w-[22%] px-4 py-4 text-center align-top",
                                        plan.highlight && "bg-accent/[0.06]",
                                    )}
                                >
                    <span
                        className={cn(
                            "block font-mono text-base font-semibold",
                            plan.highlight ? "text-accent" : "text-foreground",
                        )}
                    >
                      {plan.name}
                    </span>
                                    {plan.badge ? (
                                        <span className="mt-1 inline-block rounded-full bg-accent px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white">
                        {plan.badge}
                      </span>
                                    ) : (
                                        <span className="mt-1 block text-[11px] text-muted-foreground">{plan.tagline.split(".")[0]}</span>
                                    )}
                                </th>
                            ))}
                        </tr>
                        </thead>
                        <tbody>
                        {groups.map((group) => (
                            <Fragment key={group.title}>
                                <tr className="bg-muted/30">
                                    <td
                                        colSpan={PRICING_PLANS.length + 1}
                                        className="px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                                    >
                                        {group.title}
                                    </td>
                                </tr>
                                {group.rows.map((row) => (
                                    <tr key={row.label} className="border-b border-border last:border-b-0">
                                        <td className="px-4 py-3.5 align-middle">
                                            <span className="text-sm font-medium text-foreground">{row.label}</span>
                                            {row.hint ? (
                                                <span className="mt-0.5 block text-xs text-muted-foreground">{row.hint}</span>
                                            ) : null}
                                        </td>
                                        {PRICING_PLANS.map((plan) => (
                                            <Cell key={plan.id} value={row.values[plan.id]} highlight={plan.highlight} />
                                        ))}
                                    </tr>
                                ))}
                            </Fragment>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <p className="mt-3 text-xs text-muted-foreground">
                Advanced features run under your own free-tier accounts — you own your data, with no lock-in.
            </p>
        </section>
    )
}
