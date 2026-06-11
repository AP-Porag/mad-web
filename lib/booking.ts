// lib/booking.ts
import { addDays, addMinutes, format, isAfter, startOfDay } from "date-fns"

import { BOOKING_CONFIG } from "@/content/bookingConfig"

export type Slot = {
  /** UTC ISO string */
  start: string
  /** UTC ISO string */
  end: string
}

export type BookingDoc = {
  slotStart: string
  slotEnd: string
  timezone: string
  durationMinutes: number
  name: string
  email: string
  company?: string
  phone?: string
  discussion: string
  source: "direct" | "estimator_email" | "contact_form"
  estimateId?: string
  status: "confirmed" | "cancelled" | "completed" | "noshow"
  meetingLink: string
  icsAttached: boolean
  confirmationToken: string
  createdAt: Date
  updatedAt: Date
}

export function isValidDateParam(date: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date))
}

export function isDateBookable(date: string): boolean {
  const cfg = BOOKING_CONFIG
  if (cfg.blockoutDates.includes(date)) return false

  const day = new Date(`${date}T12:00:00${cfg.utcOffset}`)
  if (!cfg.workingHours[day.getDay()]) return false

  const today = startOfDay(new Date())
  const target = startOfDay(new Date(`${date}T00:00:00`))
  const max = addDays(today, cfg.daysOutMaximum)
  return !isAfter(target, max) && !isAfter(today, addDays(target, 1))
}

/**
 * Generates every possible slot for a date in the studio's working hours,
 * returned as UTC ISO strings. Filters out slots inside the minimum-notice
 * window. Does NOT know about existing bookings — callers exclude those.
 */
export function generateSlotsForDate(date: string): Slot[] {
  const cfg = BOOKING_CONFIG
  if (!isDateBookable(date)) return []

  const probe = new Date(`${date}T12:00:00${cfg.utcOffset}`)
  const window = cfg.workingHours[probe.getDay()]
  if (!window) return []

  const dayStart = new Date(`${date}T${window.start}:00${cfg.utcOffset}`)
  const dayEnd = new Date(`${date}T${window.end}:00${cfg.utcOffset}`)
  const step = cfg.slotDurationMinutes + cfg.bufferBetweenSlotsMinutes
  const earliest = addMinutes(new Date(), cfg.minNoticeHours * 60)

  const slots: Slot[] = []
  let cursor = dayStart
  while (!isAfter(addMinutes(cursor, cfg.slotDurationMinutes), dayEnd)) {
    if (isAfter(cursor, earliest)) {
      slots.push({
        start: cursor.toISOString(),
        end: addMinutes(cursor, cfg.slotDurationMinutes).toISOString(),
      })
    }
    cursor = addMinutes(cursor, step)
  }
  return slots
}

/** Returns the studio-timezone calendar date ("YYYY-MM-DD") for a UTC instant */
export function studioDateOf(utcIso: string): string {
  const d = new Date(utcIso)
  const shifted = addMinutes(d, 6 * 60) // Asia/Dhaka is UTC+6, no DST
  return format(
    new Date(Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate())),
    "yyyy-MM-dd"
  )
}

/** True when slotStart is one of the legitimately generatable slots for its date */
export function isGeneratableSlot(slotStartIso: string): boolean {
  const date = studioDateOf(slotStartIso)
  return generateSlotsForDate(date).some(
    (s) => new Date(s.start).getTime() === new Date(slotStartIso).getTime()
  )
}