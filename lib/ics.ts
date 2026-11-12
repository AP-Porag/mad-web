// lib/ics.ts
// RFC 5545 calendar file builder. Times are emitted in UTC so every client converts correctly.

export type IcsEvent = {
  readonly uid: string
  readonly start: Date
  readonly end: Date
  readonly summary: string
  readonly description: string
  readonly location?: string
  readonly url?: string
  readonly organizerName: string
  readonly organizerEmail: string
  readonly attendeeName?: string
  readonly attendeeEmail?: string
}

function pad(value: number): string {
  return value.toString().padStart(2, "0")
}

function toIcsUtc(date: Date): string {
  return (
    `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}` +
    `T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`
  )
}

function escapeText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n")
}

function cleanParam(value: string): string {
  return value.replace(/["\r\n;:,]/g, " ").trim()
}

function foldLine(line: string): string {
  if (line.length <= 73) return line
  const chunks: string[] = [line.slice(0, 73)]
  let rest = line.slice(73)
  while (rest.length > 0) {
    chunks.push(` ${rest.slice(0, 72)}`)
    rest = rest.slice(72)
  }
  return chunks.join("\r\n")
}

export function buildIcs(event: IcsEvent): string {
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mad Brain//Booking//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.uid}`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(event.start)}`,
    `DTEND:${toIcsUtc(event.end)}`,
    `SUMMARY:${escapeText(event.summary)}`,
    `DESCRIPTION:${escapeText(event.description)}`,
  ]

  if (event.location) lines.push(`LOCATION:${escapeText(event.location)}`)
  if (event.url) lines.push(`URL:${event.url}`)

  lines.push(`ORGANIZER;CN="${cleanParam(event.organizerName)}":mailto:${event.organizerEmail}`)

  if (event.attendeeEmail) {
    const cn = cleanParam(event.attendeeName ?? event.attendeeEmail)
    lines.push(`ATTENDEE;CN="${cn}";ROLE=REQ-PARTICIPANT;PARTSTAT=ACCEPTED:mailto:${event.attendeeEmail}`)
  }

  lines.push(
    "STATUS:CONFIRMED",
    "TRANSP:OPAQUE",
    "SEQUENCE:0",
    "BEGIN:VALARM",
    "TRIGGER:-PT10M",
    "ACTION:DISPLAY",
    "DESCRIPTION:Call with Mad Brain starts in 10 minutes",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  )

  return lines.map(foldLine).join("\r\n") + "\r\n"
}