// content/clients.ts
import type { BillingCycle, PlanId } from "@/content/hostingPackages"

export type PaymentMethod =
  | "manual_wire"
  | "manual_paypal"
  | "paddle"
  | "lemonsqueezy"
  | "stripe"

export type SubscriptionStatus = "active" | "paused" | "cancelled" | "pending"

export type InvoiceStatus = "paid" | "pending" | "void"

export interface InvoiceRecord {
  date: string // ISO
  amount: number
  status: InvoiceStatus
  reference: string
}

// A term freezes the price the client locked. Renewal creates a NEW term;
// the old one moves to `history` and keeps its own frozen rate forever.
export interface TermRecord {
  plan: PlanId
  packageName: string
  billingCycle: BillingCycle
  monthlyRate: number // the rate THIS client locked for THIS term
  originalRate: number // the rate the public was paying at the time (for discount %)
  discountPercent: number
  termMonths: number
  startDate: string // ISO
  endDate: string // ISO
  nextRenewal: string // ISO
  setupPaid: number // one-time setup actually charged for this term
  status: SubscriptionStatus
  rateVersion: string // e.g. "2026-launch" — your own label, the safety is the frozen number
}

export interface ClientRecord {
  id: string
  token: string // unguessable random string — `openssl rand -hex 16`
  firstName: string
  lastName?: string
  companyName?: string
  projectName: string
  email?: string
  whatsapp?: string // digits only, country code first
  country?: string
  paymentMethod: PaymentMethod
  currentTerm: TermRecord | null // null = hasn't subscribed yet → show selector
  history: TermRecord[]
  invoices: InvoiceRecord[]
  notes?: string // internal only, never rendered
  showOffer?: boolean // manual override — force the banner on anytime
  renewalNoticeDays?: number // optional per-client window; defaults to 60
  createdAt: string
  updatedAt: string
}

// ---------------------------------------------------------------------------
// STATIC CLIENT DATA (now). Migrate to the `clients` collection in MongoDB
// later by editing /lib/clients.ts only — this file's shape becomes the
// document shape, so nothing downstream changes
//
// To add a client: copy a block, change the fields, generate a fresh token.
// ---------------------------------------------------------------------------

export const CLIENTS: readonly ClientRecord[] = [
  // Example A — a prospect who hasn't subscribed yet. Their page shows the
  // full reading experience + selector, with contact pre-filled.
  {
    id: "client_acme",
    token: "a3f9c2d18e7b4f60c1d2e3f4a5b6c7d8",
    firstName: "Daniel",
    lastName: "Okoro",
    companyName: "Acme Logistics",
    projectName: "the dispatch dashboard",
    email: "daniel@acme.example",
    whatsapp: "447700900123",
    country: "United Kingdom",
    paymentMethod: "manual_wire",
    currentTerm: null,
    history: [],
    invoices: [],
    showOffer: true, // manual override — force the banner on anytime
    renewalNoticeDays: 60, // optional per-client window; defaults to 60
    notes: "Demo prospect. Pre-fill contact, show selector.",
    createdAt: "2026-05-20T00:00:00.000Z",
    updatedAt: "2026-05-20T00:00:00.000Z",
  },
  {
    id: "client_bahali",
    token: "c384d309f2644c0cae467578a8525320",
    firstName: "Marsha",
    lastName: "Smith",
    companyName: "Bahali",
    projectName: "Bahali Provider Directory",
    email: "captain.marsha@gmail.com",
    whatsapp: "+15164690040",
    country: "United States",
    paymentMethod: "manual_wire",
    currentTerm: null,
    history: [],
    invoices: [],
    showOffer: true, // manual override — force the banner on anytime
    renewalNoticeDays: 60, // optional per-client window; defaults to 60
    notes: "Prospect. Pre-fill contact, show selector.",
    createdAt: "2026-07-31T00:00:00.000Z",
    updatedAt: "2026-07-31T00:00:00.000Z",
  },
  {
    id: "client_icert",
    token: "34b88e227ded44489457d50ac13aa063",
    firstName: "Tony",
    lastName: "Piacente",
    companyName: "ICert",
    projectName: "ICert Order Management System",
    email: "tpiacente@hotmail.com",
    whatsapp: "+16476770032",
    country: "Canada",
    paymentMethod: "manual_wire",
    currentTerm: null,
    history: [],
    invoices: [],
    showOffer: true, // manual override — force the banner on anytime...
    renewalNoticeDays: 60, // optional per-client window; defaults to 60
    notes: "Prospect. Pre-fill contact, show selector.",
    createdAt: "2026-07-31T00:00:00.000Z",
    updatedAt: "2026-07-31T00:00:00.000Z",
  },
  {
    id: "client_hilight_football",
    token: "p2LBf1OQzAPmkBTmDzbyeX5hgAsW3gL1",
    firstName: "Lucas",
    lastName: "Lanna",
    companyName: "HiLights Football",
    projectName: "HiLights Football",
    email: "lucas.lanna@hotmail.com",
    whatsapp: "+5521981677262",
    country: "France",
    paymentMethod: "manual_wire",
    currentTerm: null,
    history: [],
    invoices: [],
    showOffer: true, // manual override — force the banner on anytime
    renewalNoticeDays: 60, // optional per-client window; defaults to 60
    notes: "Prospect. Pre-fill contact, show selector.",
    createdAt: "2026-10-25T00:00:00.000Z",
    updatedAt: "2026-10-25T00:00:00.000Z",
  },

  // Example B — an active client. Their page shows their current plan,
  // payment instructions, and invoice history. Note the FROZEN rate in the
  // term, and a past term in `history` at its own old rate.
  {
    id: "client_blueprint",
    token: "b7e1d4a09f2c3e5d8a6b4c2f1e0d9c8b",
    firstName: "Simon",
    lastName: "Donald",
    companyName: "Special Recruiting Projects",
    projectName: "Blueprint Talent",
    email: "don@specialrecruitingprojects.com",
    whatsapp: "+14049188100",
    country: "United States",
    paymentMethod: "manual_wire",
    currentTerm: {
      plan: "flexible",
      packageName: "Flexible",
      billingCycle: "monthly",
      monthlyRate: 80,
      originalRate: 80,
      discountPercent: 0,
      termMonths: 1,
      startDate: "2026-05-18T00:00:00.000Z",
      endDate: "2026-08-18T00:00:00.000Z",
      nextRenewal: "2026-08-15T00:00:00.000Z",
      setupPaid: 0,
      status: "active",
      rateVersion: "2026-launch",
    },
    history: [
      {
        plan: "flexible",
        packageName: "Flexible",
        billingCycle: "monthly",
        monthlyRate: 80,
        originalRate: 80,
        discountPercent: 0,
        termMonths: 1,
        startDate: "2026-05-18T00:00:00.000Z",
        endDate: "2026-08-18T00:00:00.000Z",
        nextRenewal: "2026-08-15T00:00:00.000Z",
        setupPaid: 0,
        status: "active",
        rateVersion: "2025-intro",
      },
    ],
    invoices: [
      {
        date: "2026-06-30T00:00:00.000Z",
        amount: 80,
        status: "paid",
        reference: "INV-S2706202601",
      },
      {
        date: "2026-07-15T00:00:00.000Z",
        amount: 80,
        status: "paid",
        reference: "MDB-S2407202602",
      },
      {
        date: "2026-08-15T00:00:00.000Z",
        amount: 80,
        status: "pending",
        reference: "MDB-S1508202603",
      },
    ],
    notes: "Active flexible. Sent offer for upgrading to biennial; old rate frozen in history.",
    showOffer: true, // manual override — force the banner on anytime
    renewalNoticeDays: 3, // optional per-client window; defaults to 60
    createdAt: "2026-06-01T00:00:00.000Z",
    updatedAt: "2026-06-01T00:00:00.000Z",
  },
] as const
