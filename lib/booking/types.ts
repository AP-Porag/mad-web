// lib/booking/types.ts

export type Interval = { start: string; end: string }

export type SlotReason = "notice" | "booked"

export type ApiSlot = {
  start: string
  end: string
  available: boolean
  reason?: SlotReason
}

export type BookingMode = "google" | "local" | "unavailable"

export type BookingSource = "direct" | "estimator_email" | "contact_form" | "chat"

export type SlotsResponse = {
  mode: BookingMode
  slots: ApiSlot[]
  error?: string
}

export type BookingSuccess = {
  ok: true
  start: string
  end: string
  meetLink: string | null
  mode: BookingMode
}

export type BookingFailure = {
  ok: false
  error: string
  message: string
}

export type BookingResponse = BookingSuccess | BookingFailure