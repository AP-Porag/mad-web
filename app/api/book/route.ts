// app/api/book/route.ts
import { NextRequest, NextResponse } from "next/server"

import { z } from "zod"
import { format } from "date-fns"

import { BOOKING_CONFIG } from "@/content/bookingConfig"
import { isGeneratableSlot, studioDateOf, type BookingDoc } from "@/lib/booking"
import { buildBookingIcs } from "@/lib/ics"
import { sendEmail } from "@/lib/email"
import { dispatchNotification } from "@/lib/notifications"
import { getBookingsCollection, isDbConfigured } from "@/lib/mongodb"
import { NOTIFICATION_TARGETS } from "@/content/notificationTargets"

export const dynamic = "force-dynamic"

const bookingSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid work email").max(200),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  phone: z.string().trim().max(50).optional().or(z.literal("")),
  discussion: z
    .string()
    .trim()
    .min(30, "Tell us a bit more — at least 30 characters")
    .max(500),
  slotStart: z.string().datetime({ offset: true }),
  timezone: z.string().trim().min(1).max(80),
  source: z.enum(["direct", "estimator_email", "contact_form"]).default("direct"),
  estimateId: z.string().trim().max(64).optional(),
})

// Simple in-memory rate limiter: 5 requests/min per IP.
// Acceptable for a single-region serverless deploy; resets on cold start.
const hits = new Map<string, number[]>()
function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const windowStart = now - 60_000
  const list = (hits.get(ip) ?? []).filter((t) => t > windowStart)
  list.push(now)
  hits.set(ip, list)
  return list.length > 5
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a minute and try again." },
      { status: 429 }
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 })
  }

  const parsed = bookingSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
      { status: 422 }
    )
  }

  const data = parsed.data
  const slotStart = new Date(data.slotStart)
  const slotEnd = new Date(slotStart.getTime() + BOOKING_CONFIG.slotDurationMinutes * 60_000)

  // Guard 1: the slot must be one the system could legitimately offer
  if (!isGeneratableSlot(slotStart.toISOString())) {
    return NextResponse.json(
      { ok: false, error: "That time is no longer available. Please pick another slot." },
      { status: 409 }
    )
  }

  const partialFailures: string[] = []
  const confirmationToken = crypto.randomUUID()
  const meetingLink = BOOKING_CONFIG.meetingLinkPattern

  // Guard 2: race-condition check + persist
  try {
    if (isDbConfigured()) {
      const bookings = getBookingsCollection()
      const clash = await bookings.findOne({
        slotStart: slotStart.toISOString(),
        status: "confirmed",
      })
      if (clash) {
        return NextResponse.json(
          { ok: false, error: "Someone just booked that slot. Please pick another time." },
          { status: 409 }
        )
      }

      const doc: BookingDoc = {
        slotStart: slotStart.toISOString(),
        slotEnd: slotEnd.toISOString(),
        timezone: data.timezone,
        durationMinutes: BOOKING_CONFIG.slotDurationMinutes,
        name: data.name,
        email: data.email,
        company: data.company || undefined,
        phone: data.phone || undefined,
        discussion: data.discussion,
        source: data.source,
        estimateId: data.estimateId,
        status: "confirmed",
        meetingLink,
        icsAttached: true,
        confirmationToken,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      const result = await bookings.insertOne(doc)
      if (!result.acknowledged) partialFailures.push("mongodb")
    } else {
      partialFailures.push("mongodb_not_configured")
    }
  } catch (err) {
    console.error("[book] db write failed:", err)
    partialFailures.push("mongodb")
  }

  // Build ICS once, shared by user + admin emails
  const ics = buildBookingIcs({
    uid: `${confirmationToken}@madbrain.dev`,
    start: slotStart,
    end: slotEnd,
    attendeeName: data.name,
    attendeeEmail: data.email,
    discussion: data.discussion,
    meetingLink,
  })
  const icsAttachment = {
    filename: "mad-brain-call.ics",
    content: Buffer.from(ics).toString("base64"),
    contentType: "text/calendar",
  }

  const dateLabel = format(slotStart, "EEEE, MMMM d, yyyy")
  const timeLabelUtc = format(slotStart, "HH:mm 'UTC'")
  const studioDate = studioDateOf(slotStart.toISOString())

  const [userEmailResult, notifyResult] = await Promise.allSettled([
    sendEmail({
      to: data.email,
      subject: `Your call with Mad Brain is confirmed — ${dateLabel}`,
      html: buildUserConfirmationHtml({
        name: data.name,
        dateLabel,
        timeLabelUtc,
        timezone: data.timezone,
        meetingLink,
      }),
      attachments: [icsAttachment],
    }),
    dispatchNotification("booking", {
      title: "🗓 New booking",
      summary: `${data.name} (${data.email}) on ${dateLabel} at ${timeLabelUtc}`,
      details: {
        Topic: data.discussion,
        ...(data.company ? { Company: data.company } : {}),
        ...(data.phone ? { Phone: data.phone } : {}),
        Source: data.source,
        "Studio date": studioDate,
        "Visitor timezone": data.timezone,
      },
      link: meetingLink,
      attachments: [icsAttachment],
    }),
  ])

  if (userEmailResult.status === "rejected") {
    console.error("[book] user email failed:", userEmailResult.reason)
    partialFailures.push("user_email")
  }
  if (notifyResult.status === "rejected") {
    console.error("[book] notification dispatch failed:", notifyResult.reason)
    partialFailures.push("notifications")
  }

  if (partialFailures.length > 0) {
    console.warn(
      `[book] booking ${confirmationToken} for ${NOTIFICATION_TARGETS.emails[0]} completed with partial failures:`,
      partialFailures
    )
  }

  return NextResponse.json({
    ok: true,
    confirmationToken,
    slotStart: slotStart.toISOString(),
    slotEnd: slotEnd.toISOString(),
    meetingLink,
    ics: Buffer.from(ics).toString("base64"),
    ...(partialFailures.length > 0 ? { partialFailures } : {}),
  })
}

function buildUserConfirmationHtml(params: {
  name: string
  dateLabel: string
  timeLabelUtc: string
  timezone: string
  meetingLink: string
}): string {
  return `
  <div style="font-family: Inter, -apple-system, sans-serif; max-width: 560px; margin: 0 auto; color: #0A0E1A;">
    <h1 style="font-size: 22px; font-weight: 600;">You're booked, ${params.name}.</h1>
    <p style="line-height: 1.6;">
      Your call with Mad Brain is confirmed for <strong>${params.dateLabel}</strong>
      at <strong>${params.timeLabelUtc}</strong>
      (shown in your calendar in your local timezone: ${params.timezone}).
    </p>
    <p style="line-height: 1.6;">
      <strong>Join link:</strong>
      <a href="${params.meetingLink}" style="color: #FF5500;">${params.meetingLink}</a>
    </p>
    <h2 style="font-size: 16px; font-weight: 600; margin-top: 28px;">What to expect</h2>
    <ul style="line-height: 1.8; padding-left: 20px;">
      <li>15 minutes, no sales pitch</li>
      <li>We'll talk about what you're building and where it's stuck</li>
      <li>You'll leave with a clear next step — even if it's not with us</li>
    </ul>
    <p style="line-height: 1.6;">
      A calendar invite is attached to this email. Need to reschedule?
      Just reply and we'll sort it out.
    </p>
    <p style="line-height: 1.6; color: #6B7280; font-size: 13px; margin-top: 28px;">
      Mad Brain — custom software development studio<br/>
      <a href="https://madbrain.dev" style="color: #6B7280;">madbrain.dev</a>
    </p>
  </div>`
}