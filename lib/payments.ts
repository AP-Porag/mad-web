// lib/payments.ts
import type { PaymentMethod } from "@/content/clients"

/**
 * Payment abstraction layer.
 *
 * SWITCHING PROVIDERS LATER = editing this file only. Set a client's
 * `paymentMethod` on their record and the per-client page renders the right
 * instructions automatically via PaymentInstructions.
 *
 * All env reads happen here, server-side. getPaymentConfig() returns a plain,
 * serializable object that is safe to pass into a client component.
 */

export interface WireField {
  label: string
  value: string
  copyable: boolean
}

export type PaymentKind = "wire" | "paypal" | "checkout" | "unavailable"

export interface PaymentConfig {
  method: PaymentMethod
  kind: PaymentKind
  title: string
  intro: string
  reassurance: string
  wireFields: WireField[]
  paypalUrl: string | null
  checkoutNote: string | null
}

const SUPPORT_EMAIL = process.env.RESEND_ADMIN_EMAIL ?? "hello@madbrain.dev"

function wireFields(): WireField[] {
  return [
    { label: "Account holder", value: process.env.WISE_ACCOUNT_NAME ?? "Mad Brain", copyable: true },
    { label: "Account number", value: process.env.WISE_ACCOUNT_NUMBER ?? "Set WISE_ACCOUNT_NUMBER", copyable: true },
    { label: "ACH routing number", value: process.env.WISE_ROUTING_NUMBER ?? "Set WISE_ROUTING_NUMBER", copyable: true },
    { label: "Wire routing number", value: process.env.WISE_WIRE_ROUTING ?? "Set WISE_WIRE_ROUTING", copyable: true },
    { label: "Account type", value: process.env.WISE_ACCOUNT_TYPE ?? "Checking", copyable: false },
    { label: "Bank name", value: process.env.WISE_BANK_NAME ?? "Wise", copyable: true },
    { label: "Bank address", value: process.env.WISE_BANK_ADDRESS ?? "30 W. 26th Street, Sixth Floor, New York NY 10010", copyable: true },
  ]
}

export function getPaymentConfig(method: PaymentMethod): PaymentConfig {
  switch (method) {
    case "manual_wire":
      return {
        method,
        kind: "wire",
        title: "Pay by bank transfer (USD)",
        intro:
          "We invoice in US dollars through Wise. Send the transfer to the account below and quote your invoice reference so we can match your payment instantly.",
        reassurance: `Paid to Mad Brain — a registered software development studio. Questions about your invoice? Reply to it directly, or email ${SUPPORT_EMAIL}. You'll always reach a real person.`,
        wireFields: wireFields(),
        paypalUrl: null,
        checkoutNote: null,
      }
    case "manual_paypal":
      return {
        method,
        kind: "paypal",
        title: "Pay by PayPal",
        intro: "Use the secure PayPal link below and add your invoice reference in the payment notes.",
        reassurance: `Paid to Mad Brain — a registered software development studio. Questions? Email ${SUPPORT_EMAIL}.`,
        wireFields: [],
        paypalUrl: process.env.PAYPAL_PAYMENT_LINK ?? null,
        checkoutNote: null,
      }
    case "paddle":
    case "lemonsqueezy":
    case "stripe":
      return {
        method,
        kind: "checkout",
        title: "Card checkout",
        intro: "Secure card checkout is being set up for your account.",
        reassurance: `We'll email you a secure checkout link shortly. Questions? Email ${SUPPORT_EMAIL}.`,
        wireFields: [],
        paypalUrl: null,
        checkoutNote: "Card payments are coming soon. In the meantime we'll send you an invoice you can pay by transfer.",
      }
    default:
      return {
        method,
        kind: "unavailable",
        title: "Payment",
        intro: "We'll send your payment details with your invoice.",
        reassurance: `Questions? Email ${SUPPORT_EMAIL}.`,
        wireFields: [],
        paypalUrl: null,
        checkoutNote: null,
      }
  }
}