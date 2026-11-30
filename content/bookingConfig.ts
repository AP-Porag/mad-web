// content/bookingConfig.ts

export type DayWindow = { readonly start: string; readonly end: string }

export type BookingConfig = {
  readonly hostName: string
  readonly hostEmail: string
  readonly timezone: string
  readonly timezoneLabel: string
  readonly workingHours: ReadonlyArray<DayWindow | null>
  readonly slotDurationMinutes: number
  readonly slotIntervalMinutes: number
  readonly minNoticeHours: number
  readonly daysOut: number
  readonly blockoutDates: ReadonlyArray<string>
  readonly meetingPlatform: string
  readonly fallbackMeetingLink: string
}

export const BOOKING_CONFIG: BookingConfig = {
  hostName: "Mad Brain",
  hostEmail: "hello@madbrain.dev",
  timezone: "Asia/Dhaka",
  timezoneLabel: "Dhaka (GMT+6)",
  // Index = day of week in the host timezone. 0 = Sunday … 6 = Saturday. null = closed.
  // An end past "24:00" runs into the next morning: "28:00" = 4:00 AM the next day.
  // 09:00 → 04:00 Dhaka covers US, UK/EU and Australian business hours.
  workingHours: [
    null,
    { start: "09:00", end: "28:00" },
    { start: "09:00", end: "28:00" },
    { start: "09:00", end: "28:00" },
    { start: "09:00", end: "28:00" },
    { start: "09:00", end: "28:00" },
    null,
  ],
  slotDurationMinutes: 30,
  // Start-to-start spacing: back-to-back 30 min slots.
  slotIntervalMinutes: 30,
  minNoticeHours: 4,
  daysOut: 21,
  // ISO dates ("2026-12-25") in the host timezone that are fully unavailable.
  blockoutDates: [],
  meetingPlatform: "Google Meet",
  // Used only in "local" mode (Google Calendar not configured). Set a persistent room.
  fallbackMeetingLink: process.env.NEXT_PUBLIC_MEETING_LINK ?? "https://meet.google.com",
}