// app/api/book/slots/route.ts
import { NextResponse } from "next/server"

import { BOOKING_CONFIG } from "@/content/bookingConfig"
import {
  bookingWindow,
  generateSlotsInRange,
  getBookingMode,
  getBusy,
  overlapsAny,
} from "@/lib/booking/availability"
import { createRateLimiter, getClientIp } from "@/lib/booking/rate-limit"
import type { ApiSlot, Interval, SlotsResponse } from "@/lib/booking/types"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const MAX_RANGE_MS = 45 * 86_400_000
const isLimited = createRateLimiter(60, 60_000)

function respond(body: SlotsResponse, status = 200): NextResponse {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } })
}

export async function GET(request: Request): Promise<NextResponse> {
  const mode = getBookingMode()

  if (isLimited(getClientIp(request))) {
    return respond({ mode, slots: [], error: "rate_limited" }, 429)
  }
  if (mode === "unavailable") {
    return respond({ mode, slots: [] })
  }

  const { searchParams } = new URL(request.url)
  const from = new Date(searchParams.get("from") ?? "")
  const to = new Date(searchParams.get("to") ?? "")
  const fromMs = from.getTime()
  const toMs = to.getTime()

  if (Number.isNaN(fromMs) || Number.isNaN(toMs) || fromMs >= toMs || toMs - fromMs > MAX_RANGE_MS) {
    return respond({ mode, slots: [], error: "invalid_range" }, 400)
  }

  const { earliest, latest } = bookingWindow()
  const candidates = generateSlotsInRange(from, to).filter(
    (slot) => new Date(slot.start).getTime() <= latest,
  )
  if (candidates.length === 0) return respond({ mode, slots: [] })

  // Only ask about the part of the range that can still be booked.
  const busyFrom = new Date(Math.max(fromMs, Date.now()))
  const busyTo = new Date(Math.min(toMs, latest + BOOKING_CONFIG.slotDurationMinutes * 60_000))

  let busy: Interval[] = []
  if (busyFrom.getTime() < busyTo.getTime()) {
    try {
      busy = await getBusy(busyFrom, busyTo, mode)
    } catch (error) {
      console.error("[book/slots] availability lookup failed:", error)
      return respond({ mode, slots: [], error: "availability_failed" }, 502)
    }
  }

  const slots: ApiSlot[] = candidates.map((slot) => {
    const startMs = new Date(slot.start).getTime()
    const endMs = new Date(slot.end).getTime()
    if (startMs < earliest) return { ...slot, available: false, reason: "notice" }
    if (overlapsAny(startMs, endMs, busy)) return { ...slot, available: false, reason: "booked" }
    return { ...slot, available: true }
  })

  return respond({ mode, slots })
}