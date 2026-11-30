// app/api/book/route.ts
import { NextResponse } from "next/server"

import { BOOKING_CONFIG } from "@/content/bookingConfig"
import { botBlockedResponse, runBotChecks } from "@/lib/bot-protection"
import { BOT_ACTIONS } from "@/lib/bot-protection-shared"
import { sendEmail } from "@/lib/email"
import { createBookingEvent } from "@/lib/google-calendar"
import { dispatchNotification } from "@/lib/notifications"
import { SITE } from "@/lib/site"
import {
  bookingWindow,
  getBookingMode,
  getBusy,
  isOfferableSlot,
  overlapsAny,
} from "@/lib/booking/availability"
import { buildConfirmationEmail } from "@/lib/booking/emails"
import { buildIcsPath } from "@/lib/booking/links"
import { createRateLimiter, getClientIp } from "@/lib/booking/rate-limit"
import { bookingRequestSchema } from "@/lib/booking/schema"
import { saveBooking, type BookingRecord } from "@/lib/booking/store"
import { describeSlot, safeTimeZone } from "@/lib/booking/time"
import type { BookingFailure, BookingSuccess } from "@/lib/booking/types"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const isLimited = createRateLimiter(5, 60_000)
const GENERIC_ERROR = `Something went wrong. Try again or email ${BOOKING_CONFIG.hostEmail} directly.`

const SOURCE_LABEL: { [key: string]: string } = {
  direct: "Booking page",
  estimator_email: "Estimator email",
  contact_form: "Contact form",
  chat: "Alyssa chat",
}

function fail(status: number, error: string, message: string): NextResponse {
  const body: BookingFailure = { ok: false, error, message }
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } })
}

export async function POST(request: Request): Promise<NextResponse> {
  const ip = getClientIp(request)
  if (isLimited(ip)) {
    return fail(429, "rate_limited", "Too many attempts. Please wait a minute and try again.")
  }

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return fail(400, "invalid_json", GENERIC_ERROR)
  }

  const parsed = bookingRequestSchema.safeParse(raw)
  if (!parsed.success) {
    return fail(400, "validation", "Please check the form and try again.")
  }

  const input = parsed.data
  const mode = getBookingMode()
  const durationMs = BOOKING_CONFIG.slotDurationMinutes * 60_000
  const start = new Date(input.start)
  const end = new Date(start.getTime() + durationMs)

  // Honeypot + minimum submit time + Turnstile.
  const bot = await runBotChecks(input, { ip, action: BOT_ACTIONS.booking })
  if (!bot.ok) {
    // Honeypot: pretend success, store nothing.
    if (bot.silent) {
      const fake: BookingSuccess = { ok: true, start: start.toISOString(), end: end.toISOString(), meetLink: null, mode }
      return NextResponse.json(fake)
    }
    return botBlockedResponse(bot)
  }

  if (mode === "unavailable") {
    return fail(503, "not_configured", `Online booking is being set up. Email ${BOOKING_CONFIG.hostEmail} and we'll schedule your call.`)
  }

  const { earliest, latest } = bookingWindow()
  if (!isOfferableSlot(start.toISOString()) || start.getTime() < earliest || start.getTime() > latest) {
    return fail(409, "slot_unavailable", "That time is no longer available. Please pick another slot.")
  }

  // Race guard — re-check the exact slot against live availability.
  try {
    const busy = await getBusy(start, end, mode)
    if (overlapsAny(start.getTime(), end.getTime(), busy)) {
      return fail(409, "slot_taken", "Someone just booked that time. Please pick another slot.")
    }
  } catch (error) {
    console.error("[book] availability re-check failed:", error)
    if (mode === "google") {
      return fail(502, "availability_failed", GENERIC_ERROR)
    }
  }

  const timeZone = safeTimeZone(input.timezone)
  const company = input.company?.trim() || undefined
  const phone = input.phone?.trim() || undefined

  let meetLink: string | null = mode === "local" ? BOOKING_CONFIG.fallbackMeetingLink : null
  let googleEventId: string | null = null

  if (mode === "google") {
    const description = [
      `Topic: ${input.discussion}`,
      company ? `Company: ${company}` : null,
      phone ? `Phone / WhatsApp: ${phone}` : null,
      `Guest timezone: ${timeZone}`,
      `Source: ${input.source}`,
      "",
      "Booked via madbrain.dev/book",
    ]
      .filter((line): line is string => line !== null)
      .join("\n")

    try {
      const event = await createBookingEvent({
        start,
        end,
        timeZone: BOOKING_CONFIG.timezone,
        summary: `Mad Brain × ${input.name} — ${BOOKING_CONFIG.slotDurationMinutes}-min call`,
        description,
        attendeeName: input.name,
        attendeeEmail: input.email,
      })
      meetLink = event.meetLink
      googleEventId = event.eventId
    } catch (error) {
      console.error("[book] calendar event creation failed:", error)
      return fail(502, "calendar_error", `We couldn't confirm that booking. Try again or email ${BOOKING_CONFIG.hostEmail}.`)
    }
  }

  const guest = describeSlot(start, end, timeZone)
  const host = describeSlot(start, end, BOOKING_CONFIG.timezone)
  const hostTimeLabel = `${host.date}, ${host.time} (${BOOKING_CONFIG.timezoneLabel})`
  const guestTimeLabel = `${guest.date}, ${guest.time} (${guest.zone})`
  const icsUrl = `${SITE.url}${buildIcsPath({ start: start.toISOString(), end: end.toISOString(), meetLink, name: input.name })}`
  const now = new Date()

  const record: BookingRecord = {
    slotStart: start.toISOString(),
    slotEnd: end.toISOString(),
    timezone: timeZone,
    hostTimezone: BOOKING_CONFIG.timezone,
    durationMinutes: BOOKING_CONFIG.slotDurationMinutes,
    name: input.name,
    email: input.email,
    company,
    phone,
    discussion: input.discussion,
    source: input.source,
    estimateToken: input.estimateToken,
    status: "confirmed",
    mode,
    meetingLink: meetLink,
    googleEventId,
    createdAt: now,
    updatedAt: now,
  }

  const email = buildConfirmationEmail({
    name: input.name,
    dateLabel: guest.date,
    timeLabel: guest.time,
    endTimeLabel: guest.endTime,
    zoneLabel: guest.zone,
    hostTimeLabel,
    durationMinutes: BOOKING_CONFIG.slotDurationMinutes,
    meetingPlatform: BOOKING_CONFIG.meetingPlatform,
    meetLink,
    icsUrl,
    calendarInviteSent: mode === "google",
  })

  // Shape matches EventPayload in lib/notifications.ts: { title, summary, details, link }.
  // Empty detail values are skipped by the builder, so optional fields use "".
  const notification = {
    title: "🗓 New booking",
    summary: `${input.name} (${input.email}) booked a ${BOOKING_CONFIG.slotDurationMinutes}-min call.`,
    details: {
      "When (Dhaka)": hostTimeLabel,
      "Guest time": guestTimeLabel,
      Name: input.name,
      Email: input.email,
      Company: company ?? "",
      Phone: phone ?? "",
      Topic: input.discussion,
      Source: SOURCE_LABEL[input.source] ?? input.source,
      Estimate: input.estimateToken ?? "",
      Calendar: mode === "google" ? "Google Calendar + Meet" : "Local (no Google sync)",
    },
    ...(meetLink ? { link: meetLink } : {}),
  }

  // Side effects never block a confirmed booking.
  const results = await Promise.allSettled([
    saveBooking(record),
    sendEmail({
      to: input.email,
      subject: email.subject,
      html: email.html,
      text: email.text,
      replyTo: BOOKING_CONFIG.hostEmail,
    }),
    dispatchNotification("booking", notification),
  ])

  const labels = ["mongodb", "customer_email", "notification"]
  results.forEach((result, index) => {
    if (result.status === "rejected") {
      console.error(`[book] ${labels[index]} failed:`, result.reason)
    }
  })

  // sendEmail never throws — it reports problems in its result, so check it explicitly.
  // On Vercel this shows up under Project → Logs; "skipped" means RESEND_API_KEY is
  // missing from the Vercel environment variables (or the app wasn't redeployed after adding it).
  const emailResult = results[1]
  if (emailResult.status === "fulfilled" && !emailResult.value.success) {
    console.error(
      emailResult.value.skipped
        ? "[book] confirmation email skipped: RESEND_API_KEY is not set in this environment"
        : `[book] confirmation email rejected by Resend: ${emailResult.value.error ?? "unknown error"}`,
    )
  }

  const body: BookingSuccess = {
    ok: true,
    start: start.toISOString(),
    end: end.toISOString(),
    meetLink,
    mode,
  }
  return NextResponse.json(body, { headers: { "Cache-Control": "no-store" } })
}