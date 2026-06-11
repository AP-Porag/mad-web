// lib/clients.ts
import { CLIENTS, type ClientRecord } from "@/content/clients"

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