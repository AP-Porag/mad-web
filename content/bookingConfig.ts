// content/bookingConfig.ts
export type DayWindow = { start: string; end: string } | null

export type BookingConfig = {
  ownerEmail: string
  ownerName: string
  /** IANA timezone the working hours are defined in */
  timezone: string
  /** Fixed UTC offset for the studio timezone (Asia/Dhaka has no DST) */
  utcOffset: string
  /** Keyed by JS getDay(): 0 = Sunday … 6 = Saturday */
  workingHours: Record<number, DayWindow>
  slotDurationMinutes: number
  bufferBetweenSlotsMinutes: number
  daysOutMaximum: number
  /** Minimum notice before a slot can be booked */
  minNoticeHours: number
  /** ISO dates ("YYYY-MM-DD") marked unavailable */
  blockoutDates: string[]
  meetingPlatform: "Google Meet" | "Zoom" | "Whereby"
  meetingLinkPattern: string
}

export const BOOKING_CONFIG: BookingConfig = {
  ownerEmail: "hello@madbrain.dev",
  ownerName: "Mad Brain",
  timezone: "Asia/Dhaka",
  utcOffset: "+06:00",
  workingHours: {
    0: null, // Sunday
    1: { start: "09:00", end: "17:00" },
    2: { start: "09:00", end: "17:00" },
    3: { start: "09:00", end: "17:00" },
    4: { start: "09:00", end: "17:00" },
    5: { start: "09:00", end: "17:00" },
    6: null, // Saturday
  },
  slotDurationMinutes: 15,
  bufferBetweenSlotsMinutes: 15,
  daysOutMaximum: 21,
  minNoticeHours: 2,
  blockoutDates: [],
  meetingPlatform: "Google Meet",
  meetingLinkPattern:
    process.env.NEXT_PUBLIC_MEETING_LINK ?? "https://meet.google.com/new",
}