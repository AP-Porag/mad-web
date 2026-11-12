// app/api/book/ics/route.ts
import { BOOKING_CONFIG } from "@/content/bookingConfig"
import { buildIcs } from "@/lib/ics"
import { SITE } from "@/lib/site"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const MAX_DURATION_MS = 3 * 3_600_000

export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url)
  const start = new Date(searchParams.get("start") ?? "")
  const end = new Date(searchParams.get("end") ?? "")
  const startMs = start.getTime()
  const endMs = end.getTime()

  if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs <= startMs || endMs - startMs > MAX_DURATION_MS) {
    return new Response("Invalid calendar link.", { status: 400 })
  }

  const meetRaw = searchParams.get("meet")
  const meetLink = meetRaw && meetRaw.startsWith("https://") && meetRaw.length < 300 ? meetRaw : null
  const name = (searchParams.get("name") ?? "").slice(0, 80).trim()

  const ics = buildIcs({
    uid: `booking-${startMs}@madbrain.dev`,
    start,
    end,
    summary: "Call with Mad Brain",
    description: meetLink
      ? `${BOOKING_CONFIG.slotDurationMinutes}-minute call with Mad Brain.\n\nJoin: ${meetLink}`
      : `${BOOKING_CONFIG.slotDurationMinutes}-minute call with Mad Brain. The join link is in your confirmation email.`,
    location: meetLink ?? BOOKING_CONFIG.meetingPlatform,
    url: meetLink ?? `${SITE.url}/book`,
    organizerName: BOOKING_CONFIG.hostName,
    organizerEmail: BOOKING_CONFIG.hostEmail,
    attendeeName: name || undefined,
  })

  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="mad-brain-call.ics"',
      "Cache-Control": "private, no-store",
    },
  })
}