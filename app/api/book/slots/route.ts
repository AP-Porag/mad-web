// app/api/book/slots/route.ts
import { NextRequest, NextResponse } from "next/server"

import { generateSlotsForDate, isValidDateParam, type Slot } from "@/lib/booking"
import { getBookingsCollection, isDbConfigured } from "@/lib/mongodb"

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest): Promise<NextResponse> {
  const date = req.nextUrl.searchParams.get("date")

  if (!date || !isValidDateParam(date)) {
    return NextResponse.json(
      { ok: false, error: "Invalid or missing date parameter (expected YYYY-MM-DD)" },
      { status: 400 }
    )
  }

  const allSlots = generateSlotsForDate(date)
  if (allSlots.length === 0) {
    return NextResponse.json({ ok: true, date, slots: [] satisfies Slot[] })
  }

  let bookedStarts = new Set<number>()
  try {
    if (isDbConfigured()) {
      const bookings = getBookingsCollection()
      const dayStart = new Date(allSlots[0].start)
      const dayEnd = new Date(allSlots[allSlots.length - 1].end)
      const existing = await bookings
        .find({
          status: "confirmed",
          slotStart: { $gte: dayStart.toISOString(), $lte: dayEnd.toISOString() },
        })
        .toArray()
      bookedStarts = new Set(
        existing.map((b: { slotStart: string }) => new Date(b.slotStart).getTime())
      )
    }
  } catch (err) {
    console.error("[book/slots] availability lookup failed, returning all slots:", err)
  }

  const free = allSlots.filter((s) => !bookedStarts.has(new Date(s.start).getTime()))
  return NextResponse.json({ ok: true, date, slots: free })
}