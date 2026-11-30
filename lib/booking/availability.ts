// lib/booking/availability.ts
// Slot generation + busy lookups. SERVER ONLY.
import { BOOKING_CONFIG } from "@/content/bookingConfig"
import { getBusyIntervals, isCalendarConfigured } from "@/lib/google-calendar"
import { isDbConfigured } from "@/lib/mongodb"
import { getStoredBusyIntervals } from "@/lib/booking/store"
import { addDaysToKey, dateKeyInTz, weekdayOfKey, zonedTimeToUtc } from "@/lib/booking/time"
import type { BookingMode, Interval } from "@/lib/booking/types"

const DAY_MS = 86_400_000

export function getBookingMode(): BookingMode {
  if (isCalendarConfigured()) return "google"
  if (isDbConfigured()) return "local"
  return "unavailable"
}

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number)
  return hours * 60 + minutes
}

function toClock(totalMinutes: number): string {
  const hours = String(Math.floor(totalMinutes / 60)).padStart(2, "0")
  const minutes = String(totalMinutes % 60).padStart(2, "0")
  return `${hours}:${minutes}`
}

/** Every slot the host offers on a host-timezone date, as UTC ISO strings. */
export function generateSlotsForDateKey(dateKey: string): Interval[] {
  const cfg = BOOKING_CONFIG
  if (cfg.blockoutDates.includes(dateKey)) return []
  const window = cfg.workingHours[weekdayOfKey(dateKey)]
  if (!window) return []

  const startMinutes = toMinutes(window.start)
  const endMinutes = toMinutes(window.end)
  const slots: Interval[] = []

  for (let m = startMinutes; m + cfg.slotDurationMinutes <= endMinutes; m += cfg.slotIntervalMinutes) {
    const start = zonedTimeToUtc(dateKey, toClock(m), cfg.timezone)
    if (Number.isNaN(start.getTime())) continue
    const end = new Date(start.getTime() + cfg.slotDurationMinutes * 60_000)
    slots.push({ start: start.toISOString(), end: end.toISOString() })
  }
  return slots
}

/** All offered slots whose start falls inside [from, to). */
export function generateSlotsInRange(from: Date, to: Date): Interval[] {
  const tz = BOOKING_CONFIG.timezone
  const lastKey = addDaysToKey(dateKeyInTz(to, tz), 1)
  let key = addDaysToKey(dateKeyInTz(from, tz), -1)
  const out: Interval[] = []
  let guard = 0

  while (key <= lastKey && guard < 70) {
    for (const slot of generateSlotsForDateKey(key)) {
      const ms = new Date(slot.start).getTime()
      if (ms >= from.getTime() && ms < to.getTime()) out.push(slot)
    }
    key = addDaysToKey(key, 1)
    guard += 1
  }
  return out
}

export function bookingWindow(now: number = Date.now()): { earliest: number; latest: number } {
  return {
    earliest: now + BOOKING_CONFIG.minNoticeHours * 3_600_000,
    latest: now + (BOOKING_CONFIG.daysOut + 1) * DAY_MS,
  }
}

/** True when `startIso` is exactly one of the slots the host offers. */
export function isOfferableSlot(startIso: string): boolean {
  const start = new Date(startIso)
  if (Number.isNaN(start.getTime())) return false
  const key = dateKeyInTz(start, BOOKING_CONFIG.timezone)
  // Windows can run past midnight, so a 1 AM slot may belong to the previous day.
  return [addDaysToKey(key, -1), key].some((dayKey) =>
    generateSlotsForDateKey(dayKey).some((slot) => new Date(slot.start).getTime() === start.getTime()),
  )
}

export function overlapsAny(startMs: number, endMs: number, busy: ReadonlyArray<Interval>): boolean {
  return busy.some((interval) => {
    const busyStart = new Date(interval.start).getTime()
    const busyEnd = new Date(interval.end).getTime()
    return startMs < busyEnd && endMs > busyStart
  })
}

/** Google Calendar is the source of truth in "google" mode; MongoDB in "local" mode. Throws on failure. */
export async function getBusy(from: Date, to: Date, mode: BookingMode): Promise<Interval[]> {
  if (mode === "google") return getBusyIntervals(from, to)
  if (mode === "local") return getStoredBusyIntervals(from, to)
  return []
}