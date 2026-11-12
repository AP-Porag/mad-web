// lib/booking/store.ts
// MongoDB persistence for bookings. Every call degrades to a no-op when MONGODB_URI is unset.
import { getDb, isDbConfigured } from "@/lib/mongodb"
import type { BookingMode, BookingSource, Interval } from "@/lib/booking/types"

export type BookingRecord = {
  slotStart: string
  slotEnd: string
  timezone: string
  hostTimezone: string
  durationMinutes: number
  name: string
  email: string
  company?: string
  phone?: string
  discussion: string
  source: BookingSource
  estimateToken?: string
  status: "confirmed" | "cancelled" | "completed" | "noshow"
  mode: BookingMode
  meetingLink: string | null
  googleEventId: string | null
  createdAt: Date
  updatedAt: Date
}

const COLLECTION = "bookings"

export async function getStoredBusyIntervals(from: Date, to: Date): Promise<Interval[]> {
  if (!isDbConfigured()) return []
  const db = await getDb()
  if (!db) return []

  const docs = await db
    .collection<BookingRecord>(COLLECTION)
    .find({
      status: "confirmed",
      slotStart: {
        $gte: new Date(from.getTime() - 86_400_000).toISOString(),
        $lte: to.toISOString(),
      },
    })
    .toArray()

  return docs.map((doc) => ({
    start: doc.slotStart,
    end:
      doc.slotEnd ??
      new Date(new Date(doc.slotStart).getTime() + (doc.durationMinutes ?? 15) * 60_000).toISOString(),
  }))
}

export async function saveBooking(record: BookingRecord): Promise<boolean> {
  if (!isDbConfigured()) {
    console.warn("[booking] MongoDB not configured, skipping save")
    return false
  }
  const db = await getDb()
  if (!db) return false
  const result = await db.collection<BookingRecord>(COLLECTION).insertOne(record)
  return result.acknowledged
}