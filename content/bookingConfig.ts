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
  workingHours: [
    null,
    { start: "09:00", end: "17:00" },
    { start: "09:00", end: "17:00" },
    { start: "09:00", end: "17:00" },
    { start: "09:00", end: "17:00" },
    { start: "09:00", end: "17:00" },
    null,
  ],
  slotDurationMinutes: 15,
  // Start-to-start spacing: 15 min call + 15 min buffer.
  slotIntervalMinutes: 30,
  minNoticeHours: 4,
  daysOut: 21,
  // ISO dates ("2026-12-25") in the host timezone that are fully unavailable.
  blockoutDates: [],
  meetingPlatform: "Google Meet",
  // Used only in "local" mode (Google Calendar not configured). Set a persistent room.
  fallbackMeetingLink: process.env.NEXT_PUBLIC_MEETING_LINK ?? "https://meet.google.com",
}