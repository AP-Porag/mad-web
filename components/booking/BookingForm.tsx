// components/booking/BookingForm.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowRight, Loader2 } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { Turnstile } from "@/components/shared/Turnstile"
import { useBotProtection } from "@/components/shared/useBotProtection"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { BOT_ACTIONS, getBotErrorMessage } from "@/lib/bot-protection-shared"
import { buildConfirmedPath } from "@/lib/booking/links"
import { bookingFormSchema, type BookingFormValues } from "@/lib/booking/schema"
import type { ApiSlot, BookingResponse, BookingSource } from "@/lib/booking/types"
import { cn } from "@/lib/utils"

type BookingFormProps = {
    slot: ApiSlot
    timeZone: string
    contactEmail: string
    source: BookingSource
    estimateToken?: string
    onSlotTakenAction: () => void
}

const DISCUSSION_MAX = 500
const DISCUSSION_MIN = 30

export function BookingForm({
    slot,
    timeZone,
    contactEmail,
    source,
    estimateToken,
    onSlotTakenAction,
}: BookingFormProps): React.JSX.Element {
    const router = useRouter()
    const [submitting, setSubmitting] = useState<boolean>(false)
    // This form keeps its own registered honeypot ("website"); the hook adds timing + Turnstile.
    const bot = useBotProtection(BOT_ACTIONS.booking)
    const fallbackError = `Something went wrong. Try again or email ${contactEmail} directly.`

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<BookingFormValues>({
        resolver: zodResolver(bookingFormSchema),
        defaultValues: { name: "", email: "", company: "", phone: "", discussion: "", website: "" },
    })

    const discussionLength = (watch("discussion") ?? "").trim().length

    const onSubmit = async (values: BookingFormValues): Promise<void> => {
        setSubmitting(true)
        let succeeded = false

        try {
            const { elapsedMs, turnstileToken } = await bot.collect()
            const res = await fetch("/api/book", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...values,
                    elapsedMs,
                    ...(turnstileToken ? { turnstileToken } : {}),
                    start: slot.start,
                    timezone: timeZone,
                    source,
                    ...(estimateToken ? { estimateToken } : {}),
                }),
            })
            const data = (await res.json()) as BookingResponse

            // Turnstile tokens are single-use — get a fresh one for any retry.
            if (!res.ok || !data.ok) bot.reset()

            const botMessage = getBotErrorMessage(data)
            if (botMessage) {
                toast.error(botMessage)
                return
            }

            if (res.status === 409) {
                toast.error(data.ok ? "That time was just booked. Please pick another slot." : data.message)
                onSlotTakenAction()
                return
            }

            if (!res.ok || !data.ok) {
                toast.error(data.ok ? fallbackError : data.message)
                return
            }

            succeeded = true
            toast.success("Booked — check your inbox for the details.")
            router.push(
                buildConfirmedPath({
                    start: data.start,
                    end: data.end,
                    meetLink: data.meetLink,
                    name: values.name,
                    timeZone,
                }),
            )
        } catch {
            bot.reset()
            toast.error(fallbackError)
        } finally {
            if (!succeeded) setSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-4 sm:p-6" aria-label="Your details">
            <FieldGroup>
                <div className="grid gap-5 sm:grid-cols-2">
                    <Field data-invalid={Boolean(errors.name)}>
                        <FieldLabel htmlFor="booking-name">Name</FieldLabel>
                        <Input
                            id="booking-name"
                            autoComplete="name"
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? "booking-name-error" : undefined}
                            {...register("name")}
                        />
                        <FieldError id="booking-name-error" errors={[errors.name]} />
                    </Field>

                    <Field data-invalid={Boolean(errors.email)}>
                        <FieldLabel htmlFor="booking-email">Work email</FieldLabel>
                        <Input
                            id="booking-email"
                            type="email"
                            autoComplete="email"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? "booking-email-error" : undefined}
                            {...register("email")}
                        />
                        <FieldError id="booking-email-error" errors={[errors.email]} />
                    </Field>

                    <Field data-invalid={Boolean(errors.company)}>
                        <FieldLabel htmlFor="booking-company">
                            Company <span className="font-normal text-muted-foreground">(optional)</span>
                        </FieldLabel>
                        <Input
                            id="booking-company"
                            autoComplete="organization"
                            aria-invalid={Boolean(errors.company)}
                            aria-describedby={errors.company ? "booking-company-error" : undefined}
                            {...register("company")}
                        />
                        <FieldError id="booking-company-error" errors={[errors.company]} />
                    </Field>

                    <Field data-invalid={Boolean(errors.phone)}>
                        <FieldLabel htmlFor="booking-phone">
                            Phone / WhatsApp <span className="font-normal text-muted-foreground">(optional)</span>
                        </FieldLabel>
                        <Input
                            id="booking-phone"
                            type="tel"
                            autoComplete="tel"
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? "booking-phone-error" : undefined}
                            {...register("phone")}
                        />
                        <FieldError id="booking-phone-error" errors={[errors.phone]} />
                    </Field>
                </div>

                <Field data-invalid={Boolean(errors.discussion)}>
                    <div className="flex items-baseline justify-between gap-3">
                        <FieldLabel htmlFor="booking-discussion">What would you like to discuss?</FieldLabel>
                        <span
                            className={cn(
                                "text-xs tabular-nums",
                                discussionLength > 0 && discussionLength < DISCUSSION_MIN ? "text-accent" : "text-muted-foreground",
                            )}
                            aria-live="polite"
                        >
                            {discussionLength}/{DISCUSSION_MAX}
                        </span>
                    </div>
                    <Textarea
                        id="booking-discussion"
                        rows={4}
                        maxLength={DISCUSSION_MAX}
                        placeholder="What you're building, where it's stuck, and what a good outcome looks like."
                        aria-invalid={Boolean(errors.discussion)}
                        aria-describedby={errors.discussion ? "booking-discussion-error" : undefined}
                        className="min-h-28 resize-y"
                        {...register("discussion")}
                    />
                    <FieldError id="booking-discussion-error" errors={[errors.discussion]} />
                </Field>

                {/* Honeypot — hidden from people and assistive tech */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label htmlFor="booking-website">Website</label>
                    <input id="booking-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
                </div>

                <Turnstile {...bot.turnstileProps} />

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-relaxed text-muted-foreground">
                        We only use your details for this call. See our{" "}
                        <Link href="/privacy" className="underline underline-offset-4 hover:text-foreground">
                            privacy policy
                        </Link>
                        .
                    </p>
                    <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
                        {submitting ? (
                            <>
                                <Loader2 className="size-4 animate-spin" strokeWidth={1.5} aria-hidden="true" />
                                Booking…
                            </>
                        ) : (
                            <>
                                Confirm booking
                                <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
                            </>
                        )}
                    </Button>
                </div>
            </FieldGroup>
        </form>
    )
}