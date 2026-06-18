// lib/clients.ts
import { differenceInCalendarDays } from "date-fns"
import { CLIENTS, type ClientRecord } from "@/content/clients"
import type { PlanId } from "@/content/hostingPackages"

/**
 * Single data accessor for client records.
 *
 * STATIC SOURCE (now): reads the typed array in /content/clients.ts.
 *
 * MONGODB MIGRATION (later): the `clients` collection in the "brain"
 * database uses the SAME shape as ClientRecord. Switch by replacing the
 * return line in getClientByToken with:
 *
 *   const db = await getDb()
 *   if (!db) return null
 *   return db.collection<ClientRecord>("clients").findOne({ token })
 *
 * (and add: import { getDb } from "@/lib/mongodb")
 *
 * Nothing else in the app changes — this function stays async and returns
 * the same shape, so both pages keep working unchanged.
 */
export async function getClientByToken(
  token: string,
): Promise<ClientRecord | null> {
  return CLIENTS.find((client) => client.token === token) ?? null
}

export async function getAllClientTokens(): Promise<string[]> {
  return CLIENTS.map((client) => client.token)
}

export interface RenewalOffer {
  show: boolean
  daysLeft: number
  endingSoon: boolean
  headline: string
  subline: string
  recommendedPlan: PlanId   // where the "see offer" button points / pre-selects
}

export function getRenewalOffer(client: ClientRecord): RenewalOffer | null {
  const term = client.currentTerm
  if (!term || term.status !== "active") return null

  const daysLeft = differenceInCalendarDays(new Date(term.endDate), new Date())
  const windowDays = client.renewalNoticeDays ?? 60
  const endingSoon = daysLeft <= windowDays
  const forced = client.showOffer === true

  // Show only if you've forced it, OR it's genuinely near the end.
  if (!forced && !endingSoon) return null

  if (term.plan === "flexible") {
    return {
      show: true, daysLeft, endingSoon,
      recommendedPlan: "biennial",
      headline: "Lock a lower rate.",
      subline: "Move from monthly to a 1- or 2-year plan and save up to 37%. See your options.",
    }
  }
  if (term.plan === "annual") {
    return {
      show: true, daysLeft, endingSoon,
      recommendedPlan: "biennial",
      headline: endingSoon ? `Your plan ends in ${daysLeft} days.` : "Plan ahead and save more.",
      subline: "Renew for 2 years and save the maximum — 37% off the monthly rate.",
    }
  }
  // biennial
  return {
    show: true, daysLeft, endingSoon,
    recommendedPlan: "biennial",
    headline: endingSoon ? `Your plan ends in ${daysLeft} days.` : "Book your next term early.",
    subline: "Renew now to keep your rate locked and your service uninterrupted.",
  }
}
