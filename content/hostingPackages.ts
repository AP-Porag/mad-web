// content/hostingPackages.ts

export type PlanId = "flexible" | "annual" | "biennial"
export type BillingCycle = "monthly" | "annual" | "biennial"
export type AddOnTier = "essentials" | "premium"

export interface HostingPackage {
  id: PlanId
  name: string
  billingCycle: BillingCycle
  monthlyPrice: number
  termMonths: number
  billedOnceTotal: number | null
  billingLabel: string
  savingsLabel: string | null
  savingsAmount: number | null
  savingsNote: string | null
  cancelTerms: string
  tagline: string
  highlight: boolean
  badge: string | null
  ctaLabel: string
}

export interface BaseService {
  iconName: string
  title: string
  description: string
}

export interface SetupAddOn {
  id: string
  name: string
  platform: string
  tier: AddOnTier
  price: number
  description: string
  benefit: string
  requiresR2?: boolean
  isBackup?: boolean
}

export interface DiscountTier {
  plan: string
  discount: string
  detail: string
}

export interface SetupExplained {
  plan: string
  body: string
}

export interface PlanDefault {
  plan: string
  freeAndOn: string
  preSelectedPaid: string
  maxSetupLabel: string
}

export interface Faq {
  question: string
  answer: string
}

// ---------------------------------------------------------------------------
// PRICING — single source of truth. Change prices here only.
// ---------------------------------------------------------------------------

export const PRICING_PLANS: readonly HostingPackage[] = [
  {
    id: "flexible",
    name: "Flexible",
    billingCycle: "monthly",
    monthlyPrice: 80,
    termMonths: 1,
    billedOnceTotal: null,
    billingLabel: "Billed monthly",
    savingsLabel: null,
    savingsAmount: null,
    savingsNote: null,
    cancelTerms: "Cancel anytime",
    tagline: "Stay month to month with full freedom.",
    highlight: false,
    badge: null,
    ctaLabel: "Choose Flexible",
  },
  {
    id: "annual",
    name: "Annual",
    billingCycle: "annual",
    monthlyPrice: 60,
    termMonths: 12,
    billedOnceTotal: 720,
    billingLabel: "$720 billed once, upfront",
    savingsLabel: "Save 25%",
    savingsAmount: 240,
    savingsNote: "Save $240 over the year",
    cancelTerms: "Renews after 12 months",
    tagline: "Commit to a year and pay less every month.",
    highlight: false,
    badge: null,
    ctaLabel: "Choose Annual",
  },
  {
    id: "biennial",
    name: "Biennial",
    billingCycle: "biennial",
    monthlyPrice: 50,
    termMonths: 24,
    billedOnceTotal: 1200,
    billingLabel: "$1,200 billed once, upfront",
    savingsLabel: "Save 37%",
    savingsAmount: 720,
    savingsNote: "Save $720 over the term",
    cancelTerms: "Renews after 24 months",
    tagline: "Two years, paid upfront. The biggest saving.",
    highlight: true,
    badge: "Best value",
    ctaLabel: "Choose Biennial",
  },
] as const

// Free on EVERY plan — the base managed environment.
export const BASE_SERVICES: readonly BaseService[] = [
  {
    iconName: "server",
    title: "Isolated environment with reserved resources",
    description:
        "Your software runs in its own isolated environment with reserved CPU, RAM, and NVMe storage, kept separate from every other project. Other apps can't slow you down.",
  },
  {
    iconName: "rocket",
    title: "Full deployment & configuration",
    description:
        "Your app set up and deployed correctly the first time. We do this on every project, whether or not the environment came from us.",
  },
  {
    iconName: "globe",
    title: "Domain & subdomain setup",
    description: "A clean address like portal.yourcompany.com, pointed straight at your software.",
  },
  {
    iconName: "lock",
    title: "SSL & HTTPS",
    description: "Encrypted access with auto-renewing certificates. No 'Not secure' warnings, ever.",
  },
  {
    iconName: "shield",
    title: "Firewall & server hardening",
    description: "Closed ports, key-only access, no risky password logins. Automated attacks find nothing to grab.",
  },
  {
    iconName: "history",
    title: "Version history & one-click rollback",
    description: "Every change is tracked, so a bad update can be undone instantly.",
  },
  {
    iconName: "calendarClock",
    title: "Weekly backup (free, automatic)",
    description:
        "A once-a-week snapshot, on by default for everyone, no extra account needed. Upgrade to daily off-site backups below.",
  },
  {
    iconName: "activity",
    title: "Uptime & health monitoring",
    description: "Your environment watched so problems get caught before they reach you.",
  },
  {
    iconName: "gauge",
    title: "Performance optimization",
    description: "Memory tuned and logs cleared so the app stays fast as it ages.",
  },
  {
    iconName: "wrench",
    title: "Troubleshooting & bug fixing",
    description: "Server-side breakage diagnosed and fixed. Part of the plan, not a surprise charge.",
  },
  {
    iconName: "settings",
    title: "Ongoing administration & updates",
    description: "Package updates, security patches, and maintenance handled quietly in the background.",
  },
] as const

// Paid add-ons. Free per plan is DERIVED by addOnCost() below.
//   essentials → free on Annual + Biennial
//   premium    → free on Biennial only
export const SETUP_ADDONS: readonly SetupAddOn[] = [
  {
    id: "ddos",
    name: "DDoS & bot protection",
    platform: "Cloudflare",
    tier: "essentials",
    price: 15,
    description: "Filters every request before it reaches your environment.",
    benefit: "Attacks and scrapers blocked at the edge. Your app only ever sees real traffic.",
  },
  {
    id: "spam",
    name: "Spam protection",
    platform: "Cloudflare Turnstile",
    tier: "essentials",
    price: 10,
    description: "An invisible replacement for CAPTCHA puzzles.",
    benefit: "Fake signups kept out, with no puzzles for real users.",
  },
  {
    id: "edge",
    name: "Edge caching & firewall rules",
    platform: "Cloudflare",
    tier: "essentials",
    price: 15,
    description: "Edge caching plus rate-limiting and country rules.",
    benefit: "Faster loads and fewer junk requests.",
  },
  {
    id: "daily-backup",
    name: "Daily off-site backups + failure alert",
    platform: "Cloudflare R2",
    tier: "essentials",
    price: 30,
    description:
        "A daily snapshot stored off-site as a rolling 3-day history, plus an alarm if a backup ever fails to run.",
    benefit: "Narrows worst-case data loss from up to a week down to under a day.",
    requiresR2: true,
    isBackup: true,
  },
  {
    id: "email-delivery",
    name: "Reliable email delivery",
    platform: "Brevo",
    tier: "essentials",
    price: 15,
    description: "A proper transactional relay built to reach the inbox.",
    benefit: "Password resets, invites, and alerts land in the inbox, not spam.",
  },
  {
    id: "email-forwarding",
    name: "Professional email forwarding",
    platform: "Cloudflare",
    tier: "essentials",
    price: 10,
    description: "Routes addresses like support@yourcompany.com to your existing inbox.",
    benefit: "A professional email identity at no mailbox cost.",
  },
  {
    id: "web-analytics",
    name: "Privacy-first web analytics",
    platform: "Cloudflare",
    tier: "essentials",
    price: 10,
    description: "Traffic stats with no cookie banner required.",
    benefit: "Know your traffic numbers without a privacy headache.",
  },
  {
    id: "zero-trust",
    name: "Zero Trust private access",
    platform: "Cloudflare",
    tier: "premium",
    price: 35,
    description: "Wraps your app in a private boundary; only verified people get in.",
    benefit: "Internal software hidden from the public internet entirely.",
  },
  {
    id: "uptime",
    name: "Uptime monitoring + status page",
    platform: "Better Stack",
    tier: "premium",
    price: 20,
    description: "Checked every few minutes worldwide.",
    benefit: "A clean public status page that proves your uptime.",
  },
  {
    id: "product-analytics",
    name: "Product analytics",
    platform: "PostHog",
    tier: "premium",
    price: 20,
    description: "Tracks how people move through your software, feature by feature.",
    benefit: "Real data on where users get stuck, so you can fix what matters.",
  },
  {
    id: "error-monitoring",
    name: "Error & crash monitoring",
    platform: "Sentry",
    tier: "premium",
    price: 20,
    description: "Captures code errors the moment they happen, with full detail.",
    benefit: "Bugs often fixed before your team even notices.",
  },
  {
    id: "team-alerts",
    name: "Real-time team alerts",
    platform: "Slack / Discord",
    tier: "premium",
    price: 15,
    description: "Pipes important app events into your team chat via secure webhooks.",
    benefit: "Hear about signups, orders, or milestones the instant they happen.",
  },
] as const

// ---------------------------------------------------------------------------
// Pricing helpers — the tier/free logic lives in ONE place.
// ---------------------------------------------------------------------------

export function addOnCost(addOn: SetupAddOn, plan: PlanId): number {
  if (addOn.tier === "essentials") return plan === "flexible" ? addOn.price : 0
  return plan === "biennial" ? 0 : addOn.price
}

export function isAddOnFreeOn(addOn: SetupAddOn, plan: PlanId): boolean {
  return addOnCost(addOn, plan) === 0
}

export function maxSetupFor(plan: PlanId): number {
  return SETUP_ADDONS.reduce((sum, addOn) => sum + addOnCost(addOn, plan), 0)
}

export function computeSetup(plan: PlanId, selectedIds: readonly string[]): number {
  return SETUP_ADDONS.filter((addOn) => selectedIds.includes(addOn.id)).reduce(
      (sum, addOn) => sum + addOnCost(addOn, plan),
      0,
  )
}

export const ALL_ADDON_IDS: readonly string[] = SETUP_ADDONS.map((addOn) => addOn.id)

export function getPlan(id: PlanId): HostingPackage {
  const plan = PRICING_PLANS.find((p) => p.id === id)
  if (!plan) throw new Error(`Unknown plan: ${id}`)
  return plan
}

// ---------------------------------------------------------------------------
// Copy constants
// ---------------------------------------------------------------------------

export const PAGE_INTRO =
    "Everything is laid out below in plain points — no fine print, no surprises — so you can decide with it all in front of you. The longer you commit, the more of the setup is free."

export const READING_MINUTES = 6

export const UPFRONT_RATIONALE =
    "The lower rate on Annual and Biennial is only possible because the full term is paid upfront. Committing for the whole period lets us reserve resources for your software and plan ahead, and we hand that saving straight back to you as a lower monthly price. Flexible stays month to month with no commitment, so it costs a little more — you're paying for the freedom to stop whenever you want."

export const RENEWAL_NOTICE =
    "Annual and Biennial plans renew at the pricing in effect at renewal time. There's no long-term price guarantee beyond your current term."

export const DISCOUNT_TIERS: readonly DiscountTier[] = [
  {
    plan: "Flexible",
    discount: "Full rate",
    detail: "Pay monthly, cancel anytime. You're paying a little more for maximum freedom.",
  },
  {
    plan: "Annual",
    discount: "25% lower",
    detail: "One upfront payment covers 12 months. The commitment earns the lower monthly rate.",
  },
  {
    plan: "Biennial",
    discount: "37% lower",
    detail: "One upfront payment covers 24 months. The longest commitment earns the biggest saving.",
  },
] as const

export const SETUP_EXPLAINED: readonly SetupExplained[] = [
  {
    plan: "Flexible",
    body: "Your base managed environment is set up free — our commitment on every project. Advanced features are optional one-time add-ons you pick and pay for upfront, before we build them.",
  },
  {
    plan: "Annual",
    body: "The base environment and all 7 Essentials are set up free. A few Premium add-ons (Zero Trust, the full monitoring suite) carry a small one-time fee.",
  },
  {
    plan: "Biennial",
    body: "Everything is set up free — base environment, Essentials, and every Premium feature. Nothing to pay beyond your hosting.",
  },
] as const

export const PLAN_DEFAULTS: readonly PlanDefault[] = [
  {
    plan: "Flexible — $80/mo",
    freeAndOn:
        "Full managed environment (deployment, SSL, firewall, hardening, version history + rollback, weekly backup, monitoring, performance, fixes, admin, updates).",
    preSelectedPaid:
        "All 7 Essentials + all 5 Premium add-ons, pre-ticked. Untick anything you don't need.",
    maxSetupLabel: "Up to $215 one-time if you keep everything",
  },
  {
    plan: "Annual — $60/mo",
    freeAndOn:
        "Full managed environment plus all 7 Essentials free — including the upgraded daily off-site backup (you just add the free R2 bucket).",
    preSelectedPaid: "The 5 Premium add-ons, pre-ticked and deselectable.",
    maxSetupLabel: "Up to $110 one-time if you keep all Premium add-ons",
  },
  {
    plan: "Biennial — $50/mo",
    freeAndOn:
        "Everything. Full managed environment, all Essentials, all Premium, daily off-site backup — all free.",
    preSelectedPaid: "Nothing to pay. Adjust freely; your setup total stays $0.",
    maxSetupLabel: "$0 setup",
  },
] as const

export const BACKUP_COPY = {
  weeklyTitle: "Weekly backup — free, automatic, on for every plan",
  weeklyBody:
      "A once-a-week snapshot stored safely. Restores your app to its state from up to 7 days ago. No extra account needed, on by default for everyone.",
  dailyTitle: "Daily off-site backup + failure alert — the upgrade",
  dailyBody:
      "A fresh snapshot every day, kept as a rolling 3-day history, stored off-site on your own Cloudflare R2 (free 10 GB tier — plenty for a 3-day history of an app your size). Plus a dead-man's-switch alert that pings us the instant a backup ever fails. This narrows worst-case data loss from up to a week to under a day.",
  dailyCondition:
      "Choosing Daily Backup uses one free Cloudflare R2 bucket on your own account (10 GB free tier). We set it up with you in a few minutes — it's your storage, on your account, so the backups belong to you, not us. Prefer not to? The free Weekly backup stays on automatically. You're never left without backups.",
  selectedNote: "Requires a free Cloudflare R2 bucket (we'll set it up) — replaces the default weekly backup.",
  deselectedNote: "Weekly backup stays on, free.",
} as const

export const ACCOUNT_BENEFITS = [
  {
    iconName: "badgeCheck",
    title: "You own your data",
    description:
        "Your logs, analytics, and email records stay under accounts you control. Full legal ownership and privacy.",
  },
  {
    iconName: "repeat",
    title: "No lock-in, ever",
    description:
        "If our working relationship changes, you keep every account, configuration, and history. Your software keeps running. You're never tied to us.",
  },
  {
    iconName: "zap",
    title: "Direct pricing, no markup",
    description:
        "You get each platform's free tier directly. If you ever outgrow one, you pay the provider at cost — no markup, no middleman fee from us.",
  },
] as const

export const COMPLIANCE_NOTE = {
  heading: "Account setup & access",
  body: [
    "You create your own business accounts on these platforms — Cloudflare, Brevo, Better Stack, PostHog, and Sentry — under their free developer tiers. We walk you through every step, then you grant us developer access so we can connect and configure each feature directly into your software.",
    "Your managed plan covers our labor, engineering, administration, and the core environment. It does not cover third-party platform costs if a free tier is ever exceeded.",
    "These free tiers are more than enough for internal business apps and early-stage products, so you likely won't pay a cent extra for a long time. If your usage ever grows far past the free limits, we move that one tool onto your own billing card. You pay only for exactly what you use, billed directly by the provider, with zero markup from us.",
  ],
} as const

export const WHATS_NOT_INCLUDED: readonly string[] = [
  "Building new features or new software — that's quoted separately as a development project.",
  "Your domain registration and yearly renewal — you own and renew the domain; we configure it for free.",
  "Third-party platform costs if you ever exceed a free tier (billed to you directly, at cost).",
  "Content, data entry, or account management inside your own software.",
  "Design or branding work.",
] as const

export const HOW_IT_WORKS: readonly string[] = [
  "Pick your plan and any add-ons on this page. You'll see your one-time setup total and monthly cost update as you go.",
  "Send us your choice — tap to message on WhatsApp, or email. We get your full selection automatically.",
  "We send an invoice with our Wise (USD) account details and a clear reference number.",
  "You pay, and we get to work — environment set up, app deployed, security and backups in place.",
  "We build your platform accounts together, connect every feature, and hand you your live link.",
] as const

export const FAQS: readonly Faq[] = [
  {
    question: "Is this just hosting space?",
    answer:
        "No. It's a fully managed environment. We handle the server, security, backups, monitoring, updates, and fixes, so you never touch the technical side.",
  },
  {
    question: "Why do the longer plans have to be paid upfront?",
    answer:
        "Paying the full term upfront is what makes the lower rate possible. It lets us reserve resources and plan ahead, and we pass the saving back to you. Flexible stays monthly because you're paying for the freedom to stop anytime.",
  },
  {
    question: "Can I cancel?",
    answer:
        "Flexible cancels anytime. Annual and Biennial run for their full term, then renew at the pricing in effect at that time.",
  },
  {
    question: "What's the setup fee about?",
    answer:
        "On Flexible, advanced features are one-time add-ons paid upfront, because there's no commitment to cover that work. On Annual, the Essentials are free. On Biennial, all setup is free.",
  },
  {
    question: "What's the difference between weekly and daily backup?",
    answer:
        "Weekly backup is free and on for every plan. Daily off-site backup is an upgrade that keeps a rolling 3-day history on your own free Cloudflare R2 storage, plus an alert if a backup ever fails. It's free on Annual and Biennial.",
  },
  {
    question: "Why do I need my own platform accounts?",
    answer:
        "So you own your data and configurations outright, with no lock-in and no markup. We set everything up for you under accounts you control.",
  },
  {
    question: "What if I go over a free tier?",
    answer:
        "You likely won't for a long time. If you ever do, we move that single tool onto your own billing card and you pay the provider directly at cost — never a marked-up bill from us.",
  },
  {
    question: "How do I pay?",
    answer:
        "Tell us which plan you want by WhatsApp or email. We send a Wise (USD) invoice, you pay, and we begin. No payment happens on this page.",
  },
] as const

// ---------------------------------------------------------------------------
// Send config — used by the selector + send API route.
// Fill these with your real details before launch.
// ---------------------------------------------------------------------------

export const MADBRAIN_CONTACT = {
  whatsappNumber: "8801828963235", // your WhatsApp number, digits only, country code first
  email: "hello@madbrain.dev",
} as const
