// lib/booking/time.ts
// Timezone helpers built on Intl — no extra dependency. Safe on server and client.

type DateParts = { year: number; month: number; day: number }

export function isValidTimeZone(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone }).format(new Date())
    return true
  } catch {
    return false
  }
}

export function safeTimeZone(timeZone: string | null | undefined, fallback = "UTC"): string {
  return timeZone && isValidTimeZone(timeZone) ? timeZone : fallback
}

export function parseDateKey(key: string): DateParts | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key)
  if (!match) return null
  return { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) }
}

/** "yyyy-MM-dd" for the calendar date of `date` in `timeZone`. */
export function dateKeyInTz(date: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date)
  const read = (type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((part) => part.type === type)?.value ?? "00"
  return `${read("year")}-${read("month")}-${read("day")}`
}

/** Day of week (0 = Sunday) for a calendar date key. Timezone-independent. */
export function weekdayOfKey(key: string): number {
  const parts = parseDateKey(key)
  if (!parts) return -1
  return new Date(Date.UTC(parts.year, parts.month - 1, parts.day)).getUTCDay()
}

export function addDaysToKey(key: string, days: number): string {
  const parts = parseDateKey(key)
  if (!parts) return key
  const ms = Date.UTC(parts.year, parts.month - 1, parts.day) + days * 86_400_000
  return new Date(ms).toISOString().slice(0, 10)
}

function offsetMs(date: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(date)
  const read = (type: Intl.DateTimeFormatPartTypes): number =>
    Number(parts.find((part) => part.type === type)?.value ?? 0)
  const asUtc = Date.UTC(
    read("year"),
    read("month") - 1,
    read("day"),
    read("hour") % 24,
    read("minute"),
    read("second"),
  )
  const truncated = Math.floor(date.getTime() / 1000) * 1000
  return asUtc - truncated
}

/** Converts a wall-clock time ("HH:mm") on a date key in `timeZone` to a UTC Date. DST-safe. */
export function zonedTimeToUtc(key: string, time: string, timeZone: string): Date {
  const parts = parseDateKey(key)
  const [hours, minutes] = time.split(":").map(Number)
  if (!parts || Number.isNaN(hours) || Number.isNaN(minutes)) return new Date(Number.NaN)
  const guess = Date.UTC(parts.year, parts.month - 1, parts.day, hours, minutes)
  const firstOffset = offsetMs(new Date(guess), timeZone)
  let utc = guess - firstOffset
  const secondOffset = offsetMs(new Date(utc), timeZone)
  if (secondOffset !== firstOffset) utc = guess - secondOffset
  return new Date(utc)
}

export function formatInTz(date: Date, timeZone: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: safeTimeZone(timeZone) }).format(date)
}

/** Short zone name, e.g. "GMT+6", "EST", "PDT". */
export function timeZoneShortName(date: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: safeTimeZone(timeZone),
    timeZoneName: "short",
  }).formatToParts(date)
  return parts.find((part) => part.type === "timeZoneName")?.value ?? timeZone
}

export type SlotDescription = { date: string; time: string; endTime: string; zone: string }

export function describeSlot(start: Date, end: Date, timeZone: string): SlotDescription {
  const zone = safeTimeZone(timeZone)
  return {
    date: formatInTz(start, zone, { weekday: "long", month: "long", day: "numeric", year: "numeric" }),
    time: formatInTz(start, zone, { hour: "numeric", minute: "2-digit" }),
    endTime: formatInTz(end, zone, { hour: "numeric", minute: "2-digit" }),
    zone: timeZoneShortName(start, zone),
  }
}