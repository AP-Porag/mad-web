// lib/booking/schema.ts
import { z } from "zod"

import { botFieldsSchema } from "@/lib/bot-protection-shared"

export const BOOKING_SOURCES = ["direct", "estimator_email", "contact_form", "chat"] as const

export const bookingFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "Keep it under 80 characters."),
  email: z.string().trim().email("Enter a valid work email.").max(200),
  company: z.string().trim().max(120, "Keep it under 120 characters.").optional().or(z.literal("")),
  phone: z.string().trim().max(40, "Keep it under 40 characters.").optional().or(z.literal("")),
  discussion: z
    .string()
    .trim()
    .min(30, "Tell us a bit more — at least 30 characters.")
    .max(500, "Keep it under 500 characters."),
  // Honeypot — real visitors never see or fill this.
  website: z.string().max(200).optional(),
})

export type BookingFormValues = z.infer<typeof bookingFormSchema>

// botFieldsSchema adds elapsedMs + turnstileToken (its `website` matches the honeypot above).
export const bookingRequestSchema = bookingFormSchema.merge(botFieldsSchema).extend({
  start: z.string().datetime({ offset: true }),
  timezone: z.string().trim().min(1).max(80),
  source: z.enum(BOOKING_SOURCES).default("direct"),
  estimateToken: z.string().trim().max(128).optional(),
})

export type BookingRequest = z.infer<typeof bookingRequestSchema>