// lib/google-calendar.ts
// Google Calendar over plain REST — no SDK. OAuth2 refresh-token flow for the host calendar.
// SERVER ONLY: never import this file into a client component.
import { isConfigured } from "@/lib/env"
import type { Interval } from "@/lib/booking/types"

const TOKEN_URL = "https://oauth2.googleapis.com/token"
const API_BASE = "https://www.googleapis.com/calendar/v3"
const TIMEOUT_MS = 8000

type TokenResponse = { access_token?: string; expires_in?: number; error?: string; error_description?: string }
type FreeBusyCalendar = { busy?: Interval[]; errors?: { reason?: string }[] }
type FreeBusyResponse = { calendars?: { [calendarId: string]: FreeBusyCalendar } }
type EntryPoint = { entryPointType?: string; uri?: string }
type EventResponse = { id?: string; htmlLink?: string; hangoutLink?: string; conferenceData?: { entryPoints?: EntryPoint[] } }
type GoogleErrorResponse = { error?: { message?: string } }

export type CreateBookingEventInput = {
  readonly start: Date
  readonly end: Date
  readonly timeZone: string
  readonly summary: string
  readonly description: string
  readonly attendeeName: string
  readonly attendeeEmail: string
}

export type CreatedBookingEvent = {
  readonly eventId: string | null
  readonly meetLink: string | null
  readonly htmlLink: string | null
}

let cachedToken: { value: string; expiresAt: number } | null = null

export function isCalendarConfigured(): boolean {
  return isConfigured(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REFRESH_TOKEN,
  )
}

function getCalendarId(): string {
  const id = process.env.GOOGLE_CALENDAR_ID?.trim()
  return id && id.length > 0 ? id : "primary"
}

async function getAccessToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAt - 60_000 > Date.now()) return cachedToken.value

  const body = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID ?? "",
    client_secret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    refresh_token: process.env.GOOGLE_REFRESH_TOKEN ?? "",
    grant_type: "refresh_token",
  })

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  const data = (await res.json()) as TokenResponse

  if (!res.ok || !data.access_token) {
    const detail = data.error_description ? ` — ${data.error_description}` : ""
    throw new Error(`[google-calendar] token refresh failed: ${data.error ?? res.status}${detail}`)
  }

  cachedToken = {
    value: data.access_token,
    expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000,
  }
  return cachedToken.value
}

async function googlePost<T>(path: string, payload: unknown): Promise<T> {
  const token = await getAccessToken()
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (res.status === 401) cachedToken = null
  const data = (await res.json()) as T & GoogleErrorResponse
  if (!res.ok) {
    throw new Error(`[google-calendar] ${path} failed: ${data.error?.message ?? res.status}`)
  }
  return data
}

/** Busy intervals on the host calendar between timeMin and timeMax (UTC ISO strings). */
export async function getBusyIntervals(timeMin: Date, timeMax: Date): Promise<Interval[]> {
  const calendarId = getCalendarId()
  const data = await googlePost<FreeBusyResponse>("/freeBusy", {
    timeMin: timeMin.toISOString(),
    timeMax: timeMax.toISOString(),
    items: [{ id: calendarId }],
  })

  const calendars = data.calendars ?? {}
  const entry = calendars[calendarId] ?? Object.values(calendars)[0]
  if (!entry) return []
  if (entry.errors && entry.errors.length > 0) {
    const reasons = entry.errors.map((error) => error.reason ?? "unknown").join(", ")
    throw new Error(`[google-calendar] freeBusy error: ${reasons}`)
  }
  return entry.busy ?? []
}

/** Creates the event with a Google Meet room and emails the invite to the guest. */
export async function createBookingEvent(input: CreateBookingEventInput): Promise<CreatedBookingEvent> {
  const path = `/calendars/${encodeURIComponent(getCalendarId())}/events?conferenceDataVersion=1&sendUpdates=all`

  const data = await googlePost<EventResponse>(path, {
    summary: input.summary,
    description: input.description,
    start: { dateTime: input.start.toISOString(), timeZone: input.timeZone },
    end: { dateTime: input.end.toISOString(), timeZone: input.timeZone },
    attendees: [{ email: input.attendeeEmail, displayName: input.attendeeName }],
    conferenceData: {
      createRequest: {
        requestId: crypto.randomUUID(),
        conferenceSolutionKey: { type: "hangoutsMeet" },
      },
    },
    reminders: {
      useDefault: false,
      overrides: [
        { method: "email", minutes: 60 },
        { method: "popup", minutes: 10 },
      ],
    },
    guestsCanInviteOthers: false,
    guestsCanSeeOtherGuests: false,
  })

  const videoEntry = data.conferenceData?.entryPoints?.find((entry) => entry.entryPointType === "video")

  return {
    eventId: data.id ?? null,
    meetLink: data.hangoutLink ?? videoEntry?.uri ?? null,
    htmlLink: data.htmlLink ?? null,
  }
}