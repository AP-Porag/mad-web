// lib/ics.ts
import { BOOKING_CONFIG } from "@/content/bookingConfig"

export type IcsEventInput = {
  uid: string
  /** UTC start/end */
  start: Date
  end: Date
  summary: string
  description: string
  url?: string
  location?: string
  organizer: { name: string; email: string }
  attendee: { name: string; email: string }
}

function pad(n: number): string {
  return n.toString().padStart(2, "0")
}

/** Formats a Date as an RFC 5545 UTC date-time: 20260615T093000Z */
function toIcsUtc(d: Date): string {
  return (
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
  )
}

/** Escapes text per RFC 5545 §3.3.11 */
function escapeIcsText(s: string): string {
  return s
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n")
}

/** Folds lines longer than 75 octets per RFC 5545 §3.1 */
function foldLine(line: string): string {
  if (line.length <= 75) return line
  const parts: string[] = []
  let rest = line
  parts.push(rest.slice(0, 75))
  rest = rest.slice(75)
  while (rest.length > 0) {
    parts.push(` ${rest.slice(0, 74)}`)
    rest = rest.slice(74)
  }
  return parts.join("\r\n")
}

/**
 * Builds an RFC 5545 compliant ICS calendar event.
 * Times are emitted in UTC (Z suffix) so every calendar client converts
 * them to the viewer's local timezone correctly — no VTIMEZONE needed.
 */
export function buildIcsEvent(input: IcsEventInput): string {
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mad Brain//Booking//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:REQUEST",
    "BEGIN:VEVENT",
    `UID:${input.uid}`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(input.start)}`,
    `DTEND:${toIcsUtc(input.end)}`,
    `SUMMARY:${escapeIcsText(input.summary)}`,
    `DESCRIPTION:${escapeIcsText(input.description)}`,
    ...(input.location ? [`LOCATION:${escapeIcsText(input.location)}`] : []),
    ...(input.url ? [`URL:${input.url}`] : []),
    `ORGANIZER;CN=${escapeIcsText(input.organizer.name)}:mailto:${input.organizer.email}`,
    `ATTENDEE;CN=${escapeIcsText(input.attendee.name)};ROLE=REQ-PARTICIPANT;PARTSTAT=ACCEPTED:mailto:${input.attendee.email}`,
    "STATUS:CONFIRMED",
    "TRANSP:OPAQUE",
    `SEQUENCE:0`,
    "END:VEVENT",
    "END:VCALENDAR",
  ]
  return lines.map(foldLine).join("\r\n") + "\r\n"
}

export function buildBookingIcs(params: {
  uid: string
  start: Date
  end: Date
  attendeeName: string
  attendeeEmail: string
  discussion: string
  meetingLink: string
}): string {
  return buildIcsEvent({
    uid: params.uid,
    start: params.start,
    end: params.end,
    summary: "Call with Mad Brain — 15 minutes",
    description:
      `Topic: ${params.discussion}\n\n` +
      `Join: ${params.meetingLink}\n\n` +
      `No sales pitch. We'll talk about what you're building and figure out if we're a fit.`,
    url: params.meetingLink,
    location: params.meetingLink,
    organizer: { name: BOOKING_CONFIG.ownerName, email: BOOKING_CONFIG.ownerEmail },
    attendee: { name: params.attendeeName, email: params.attendeeEmail },
  })
}