// components/payments/PlanComparison.tsx

"use client"

import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type JSX } from "react"

import { Check, Copy, Download, Mail, MessageCircle, Minus, Printer, Send, Share2 } from "lucide-react"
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

interface TermClause {
    title: string
    body: string
}

interface PlanComparisonProps {
    clientName?: string
    projectName?: string
}

// Monthly add-on prices for capacity upgrades (USD). Adjust here; the terms update automatically.
const CAPACITY_ADDONS = {
    tier2: 25,
    tier3: 50,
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
                {
                    label: "Isolated environment with reserved resources",
                    hint: "Includes deployment & configuration",
                    values: allYes(),
                },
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

function buildTerms(projectName: string | undefined): TermClause[] {
    const platform = projectName ?? "your platform"

    return [
        {
            title: "What this quotation covers",
            body: `This is a quotation for hosting management and administration of ${platform} only. It is not a quotation for continuous development and does not include it. Development work is scoped and priced separately.`,
        },
        {
            title: "Your isolated environment",
            body: `${platform} runs in its own isolated environment with reserved CPU and memory. Its code, database and files are kept separate from every other project, and no other client can access them.`,
        },
        {
            title: "Included in every plan",
            body: "Server provisioning and configuration of your environment; deployment of releases you approve; operating system and security updates; SSL, firewall and server hardening; weekly backups; and infrastructure-level troubleshooting. Extra features per plan are listed in the comparison table.",
        },
        {
            title: "Monitoring, reports and notifications",
            body: `${platform} is monitored automatically around the clock. You get a client dashboard showing your platform's status, usage against its capacity tier, deployments, backups, and all your billing details and invoices; a monthly health report by email covering uptime, usage, backups, updates applied and our recommendations; and automatic notifications if the platform goes down, when it is back up, and when usage approaches its capacity. Notifications are sent by email, and also by Telegram if you share your Telegram account with us.`,
        },
        {
            title: "What \"bug fixing\" means",
            body: "Fixing problems at the infrastructure level: the server environment, web server, database service, queues, scheduled tasks, SSL, the DNS records we manage, and the deployment pipeline. Bugs in the application's code, new features, and design or content changes are development work and are billed separately.",
        },
        {
            title: "Not included",
            body: "Application code changes and new features; UI, design and content work; SEO and marketing; setting up new third-party services after launch; legal or privacy compliance advice (for example GDPR or LGPD); support for the platform's end users; and migrations beyond the standard handover described under \"Ownership and handover\".",
        },
        {
            title: "Capacity and upgrades",
            body: `Every plan starts on Capacity Tier 1, sized for launch and early growth. We track your platform's usage against its tier. If CPU or memory stays above 70% for 7 days, or storage goes above 80%, you receive an email with a usage report and our recommendation. Upgrades happen only with your written approval: Capacity Tier 2 adds $${CAPACITY_ADDONS.tier2}/month and Capacity Tier 3 adds $${CAPACITY_ADDONS.tier3}/month to your plan. On Annual and Biennial plans, the add-on is billed for the remaining months of the term. There are never any automatic charges.`,
        },
        {
            title: "Third-party services and media",
            body: "Services such as Cloudflare, Twilio, Stripe and Resend run under your own accounts. Their usage fees (messages, storage, transactions, emails) are paid by you directly to those providers. Images and video files are stored in your own cloud storage (e.g. Cloudflare). Where a provider supports it, you give us team or member access, so you don't need to share passwords or one-time codes for each task.",
        },
        {
            title: "Backups and restores",
            body: "Weekly backups on every plan; daily off-site backups with a rolling 3-day history on Annual and Biennial. We restore from the latest available backup, so data created after that backup cannot be recovered. Restores after an infrastructure failure are always included. Restores requested because of a mistake made inside the app are included up to once per month.",
        },
        {
            title: "Response times and uptime",
            body: "Platform down or critical: we start work within 4 hours, any day. Other requests: within 1 business day (Monday-Friday, Bangladesh time, GMT+6). We aim for 99.5% monthly uptime, excluding scheduled maintenance and outages at hosting or third-party providers. This is a target, not a financial guarantee.",
        },
        {
            title: "Scheduled maintenance",
            body: "Planned work that may cause downtime is announced by email at least 24 hours in advance and done during low-traffic hours where possible. Urgent security patches may be applied immediately.",
        },
        {
            title: "Ownership and handover",
            body: "You own your code, data and domain. If you leave, we hand over the code, a full database export, the latest backups and the credentials for your own services within 7 days. No lock-in.",
        },
        {
            title: "Your responsibilities",
            body: "Keeping your own account logins secure (domain, email, Stripe, Twilio, Cloudflare and others), approving releases, and paying third-party bills on time. Issues caused by changes made by anyone outside Mad Brain are fixed as billable work.",
        },
        {
            title: "Payment, term and cancellation",
            body: "Invoices are sent by email and shown in your client dashboard, and can be paid using the methods listed on each invoice. Flexible: paid monthly in advance; cancel any time before the next billing date. Annual and Biennial: paid once upfront and non-refundable after setup; if you stop early, the service continues until the end of the paid term. The one-time setup fee covers the initial setup and migration once. Renewal is at the rate in effect at renewal time.",
        },
        {
            title: "Changes to this scope",
            body: "Anything not listed here is out of scope. Any change to the scope is agreed in writing (email or WhatsApp) before work starts.",
        },
    ]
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
    termsWrap: { borderTopWidth: 1, borderTopColor: C.border, paddingTop: 10 },
    termRow: { flexDirection: "row", marginBottom: 8 },
    termNum: { width: 20, fontSize: 9, fontFamily: "Helvetica-Bold", color: C.accent },
    termContent: { flex: 1 },
    termHead: { fontSize: 9, fontFamily: "Helvetica-Bold", marginBottom: 2 },
    termText: { fontSize: 8.5, lineHeight: 1.45, color: C.ink },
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

function PdfHeader(): JSX.Element {
    return (
        <View style={s.headerBar}>
            <Text style={s.mark}>M</Text>
            <Text style={s.wordmark}>madbrain.dev</Text>
        </View>
    )
}

function ComparisonPdf({
                           groups,
                           terms,
                           clientName,
                           projectName,
                       }: {
    groups: ComparisonGroup[]
    terms: TermClause[]
    clientName?: string
    projectName?: string
}): JSX.Element {
    return (
        <Document>
            <Page size="A4" style={s.page}>
                <PdfHeader />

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
                    on trusted platforms under your own free-tier accounts — you own your data, with no lock-in. The
                    full scope and terms are on the next page.
                </Text>
            </Page>

            <Page size="A4" style={s.page}>
                <PdfHeader />

                <Text style={s.title}>Scope & terms</Text>
                <Text style={s.sub}>
                    These terms apply to every plan in this comparison, so everyone knows exactly what is included and
                    what is not.
                </Text>

                <View style={s.termsWrap}>
                    {terms.map((term, index) => (
                        <View key={term.title} style={s.termRow} wrap={false}>
                            <Text style={s.termNum}>{index + 1}.</Text>
                            <View style={s.termContent}>
                                <Text style={s.termHead}>{term.title}</Text>
                                <Text style={s.termText}>{term.body}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                <Text style={s.footer}>
                    Managed by Mad Brain — a custom software development studio. Questions about this scope? Contact us
                    before choosing a plan and we will clarify in writing.
                </Text>
            </Page>
        </Document>
    )
}

// ---------------------------------------------------------------------------
// On-screen component
// ---------------------------------------------------------------------------

const secondaryButton =
    "inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"

const menuItem =
    "flex w-full cursor-pointer items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"

type ShareTarget = "whatsapp" | "telegram" | "email"

export default function PlanComparison({
                                           clientName,
                                           projectName,
                                       }: PlanComparisonProps): JSX.Element {
    const groups = useMemo(() => buildGroups(), [])
    const terms = useMemo(() => buildTerms(projectName), [projectName])

    const fileName = `madbrain-hosting-plans${projectName ? `-${projectName.replace(/\s+/g, "-").toLowerCase()}` : ""}.pdf`
    const shareTitle = `Managed hosting plans${projectName ? ` for ${projectName}` : ""} — Mad Brain`

    const [pdfBlob, setPdfBlob] = useState<Blob | null>(null)
    const [shareOpen, setShareOpen] = useState(false)
    const [copied, setCopied] = useState(false)
    const shareRef = useRef<HTMLDivElement>(null)

    const generateBlob = useCallback(
        (): Promise<Blob> =>
            pdf(
                <ComparisonPdf groups={groups} terms={terms} clientName={clientName} projectName={projectName} />,
            ).toBlob(),
        [groups, terms, clientName, projectName],
    )

    // Prepare the PDF in the background so Share and Print respond instantly.
    // Browsers only allow native sharing directly inside the click, not after a long await.
    useEffect(() => {
        let cancelled = false
        generateBlob()
            .then((blob) => {
                if (!cancelled) setPdfBlob(blob)
            })
            .catch(() => {
                // Falls back to generating on demand.
            })
        return () => {
            cancelled = true
        }
    }, [generateBlob])

    // Close the share menu on outside click or Escape.
    useEffect(() => {
        if (!shareOpen) return

        function onPointerDown(event: MouseEvent): void {
            if (shareRef.current && !shareRef.current.contains(event.target as Node)) setShareOpen(false)
        }
        function onKeyDown(event: KeyboardEvent): void {
            if (event.key === "Escape") setShareOpen(false)
        }

        document.addEventListener("mousedown", onPointerDown)
        document.addEventListener("keydown", onKeyDown)
        return () => {
            document.removeEventListener("mousedown", onPointerDown)
            document.removeEventListener("keydown", onKeyDown)
        }
    }, [shareOpen])

    function getBlob(): Promise<Blob> {
        return pdfBlob ? Promise.resolve(pdfBlob) : generateBlob()
    }

    async function handleDownload(): Promise<void> {
        const blob = await getBlob()
        const url = URL.createObjectURL(blob)
        const link = document.createElement("a")
        link.href = url
        link.download = fileName
        link.click()
        window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    }

    function handlePrint(): void {
        const isTouchDevice = window.matchMedia("(pointer: coarse)").matches

        // Phones can't print a hidden frame, so open the PDF in a new tab where the
        // browser's own share/print menu is available. The tab is opened inside the
        // click so it isn't blocked as a popup.
        if (isTouchDevice) {
            const tab = window.open("", "_blank")
            void getBlob().then((blob) => {
                const url = URL.createObjectURL(blob)
                if (tab) tab.location.href = url
                else window.location.href = url
            })
            return
        }

        void getBlob().then((blob) => {
            const url = URL.createObjectURL(blob)
            const frame = document.createElement("iframe")
            Object.assign(frame.style, {
                position: "fixed",
                right: "0",
                bottom: "0",
                width: "0",
                height: "0",
                border: "0",
            })
            frame.src = url
            frame.onload = () => {
                try {
                    frame.contentWindow?.focus()
                    frame.contentWindow?.print()
                } catch {
                    window.open(url, "_blank")
                }
                window.setTimeout(() => {
                    frame.remove()
                    URL.revokeObjectURL(url)
                }, 60000)
            }
            document.body.appendChild(frame)
        })
    }

    function handleShare(): void {
        const pageUrl = window.location.href

        if (typeof navigator.share === "function") {
            const file = pdfBlob ? new File([pdfBlob], fileName, { type: "application/pdf" }) : null
            const canShareFile =
                file !== null && typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })

            const data: ShareData =
                canShareFile && file
                    ? { files: [file], title: shareTitle, text: `${shareTitle} — ${pageUrl}` }
                    : { title: shareTitle, text: shareTitle, url: pageUrl }

            navigator.share(data).catch((error: unknown) => {
                const cancelledByUser = error instanceof DOMException && error.name === "AbortError"
                if (!cancelledByUser) setShareOpen(true)
            })
            return
        }

        setShareOpen((open) => !open)
    }

    function openShareTarget(target: ShareTarget): void {
        const pageUrl = window.location.href
        const text = `${shareTitle}: ${pageUrl}`
        const targets: Record<ShareTarget, string> = {
            whatsapp: `https://wa.me/?text=${encodeURIComponent(text)}`,
            telegram: `https://t.me/share/url?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(shareTitle)}`,
            email: `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(text)}`,
        }

        if (target === "email") window.location.href = targets.email
        else window.open(targets[target], "_blank", "noopener,noreferrer")
        setShareOpen(false)
    }

    function handleCopyLink(): void {
        void navigator.clipboard
            .writeText(window.location.href)
            .then(() => {
                setCopied(true)
                window.setTimeout(() => {
                    setCopied(false)
                    setShareOpen(false)
                }, 1500)
            })
            .catch(() => setShareOpen(false))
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

                <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
                    <button type="button" onClick={handlePrint} className={secondaryButton}>
                        <Printer className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                        Print
                    </button>

                    <div ref={shareRef} className="relative">
                        <button
                            type="button"
                            onClick={handleShare}
                            aria-haspopup="menu"
                            aria-expanded={shareOpen}
                            className={secondaryButton}
                        >
                            <Share2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                            Share
                        </button>

                        {shareOpen ? (
                            <div
                                role="menu"
                                aria-label="Share options"
                                className="absolute right-0 z-20 mt-2 w-52 rounded-lg border border-border bg-background p-1 shadow-lg"
                            >
                                <button type="button" role="menuitem" onClick={() => openShareTarget("whatsapp")} className={menuItem}>
                                    <MessageCircle className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                                    WhatsApp
                                </button>
                                <button type="button" role="menuitem" onClick={() => openShareTarget("telegram")} className={menuItem}>
                                    <Send className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                                    Telegram
                                </button>
                                <button type="button" role="menuitem" onClick={() => openShareTarget("email")} className={menuItem}>
                                    <Mail className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                                    Email
                                </button>
                                <button type="button" role="menuitem" onClick={handleCopyLink} className={menuItem}>
                                    {copied ? (
                                        <Check className="h-4 w-4 text-accent" strokeWidth={2} aria-hidden="true" />
                                    ) : (
                                        <Copy className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                                    )}
                                    {copied ? "Link copied" : "Copy link"}
                                </button>
                            </div>
                        ) : null}
                    </div>

                    <button
                        type="button"
                        onClick={() => void handleDownload()}
                        className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 cursor-pointer bg-accent hover:bg-accent/90 text-white"
                    >
                        <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                        Download as PDF
                    </button>
                </div>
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
