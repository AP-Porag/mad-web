// components/booking/BookingForm.tsx
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { ArrowRight, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { Slot } from "@/lib/booking"

const formSchema = z.object({
    name: z.string().trim().min(1, "Name is required").max(100),
    email: z.string().trim().email("Enter a valid work email").max(200),
    company: z.string().trim().max(150).optional().or(z.literal("")),
    phone: z.string().trim().max(50).optional().or(z.literal("")),
    discussion: z
        .string()
        .trim()
        .min(30, "Tell us a bit more — at least 30 characters")
        .max(500, "Keep it under 500 characters"),
})

type FormValues = z.infer<typeof formSchema>

type BookResponse = {
    ok: boolean
    error?: string
    confirmationToken?: string
    slotStart?: string
    meetingLink?: string
    ics?: string
}

type BookingFormProps = {
    slot: Slot
    timezone: string
    source: "direct" | "estimator_email" | "contact_form"
    estimateId?: string
}

export default function BookingForm({
    slot,
    timezone,
    source,
    estimateId,
}: BookingFormProps): React.ReactElement {
    const router = useRouter()
    const [submitting, setSubmitting] = useState<boolean>(false)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: { name: "", email: "", company: "", phone: "", discussion: "" },
    })

    const slotLabel = new Date(slot.start).toLocaleString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    })

    async function onSubmit(values: FormValues): Promise<void> {
        setSubmitting(true)
        try {
            const res = await fetch("/api/book", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...values,
                    slotStart: slot.start,
                    timezone,
                    source,
                    ...(estimateId ? { estimateId } : {}),
                }),
            })
            const data = (await res.json()) as BookResponse

            if (!res.ok || !data.ok) {
                toast.error(
                    data.error ?? "Something went wrong. Try again or email hello@madbrain.dev directly."
                )
                return
            }

            try {
                sessionStorage.setItem(
                    "madbrain_booking",
                    JSON.stringify({
                        slotStart: data.slotStart,
                        meetingLink: data.meetingLink,
                        ics: data.ics,
                    })
                )
            } catch {
                // sessionStorage unavailable — confirmation page degrades gracefully
            }

            toast.success("Booked — check your inbox for the calendar invite.")
            router.push("/book/confirmed")
        } catch {
            toast.error("Something went wrong. Try again or email hello@madbrain.dev directly.")
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <form
            onSubmit={(e) => void handleSubmit(onSubmit)(e)}
            noValidate
            className="rounded-xl border border-border bg-background p-5 sm:p-6"
            aria-label="Booking details"
        >
            <p className="mb-5 text-sm text-muted-foreground">
                Booking <span className="font-medium text-foreground">{slotLabel}</span> · 15 minutes
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="booking-name">Name</Label>
                    <Input
                        id="booking-name"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "booking-name-error" : undefined}
                        {...register("name")}
                    />
                    {errors.name && (
                        <p id="booking-name-error" className="text-xs text-red-600 dark:text-red-400">
                            {errors.name.message}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="booking-email">Work email</Label>
                    <Input
                        id="booking-email"
                        type="email"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "booking-email-error" : undefined}
                        {...register("email")}
                    />
                    {errors.email && (
                        <p id="booking-email-error" className="text-xs text-red-600 dark:text-red-400">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="booking-company">
                        Company <span className="text-muted-foreground">(optional)</span>
                    </Label>
                    <Input id="booking-company" autoComplete="organization" {...register("company")} />
                </div>

                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="booking-phone">
                        Phone / WhatsApp <span className="text-muted-foreground">(optional)</span>
                    </Label>
                    <Input id="booking-phone" type="tel" autoComplete="tel" {...register("phone")} />
                </div>
            </div>

            <div className="mt-4 flex flex-col gap-1.5">
                <Label htmlFor="booking-discussion">What would you like to discuss?</Label>
                <Textarea
                    id="booking-discussion"
                    rows={4}
                    placeholder="The project, the problem, where you're stuck — anything that helps us prepare."
                    aria-invalid={Boolean(errors.discussion)}
                    aria-describedby={errors.discussion ? "booking-discussion-error" : undefined}
                    {...register("discussion")}
                />
                {errors.discussion && (
                    <p id="booking-discussion-error" className="text-xs text-red-600 dark:text-red-400">
                        {errors.discussion.message}
                    </p>
                )}
            </div>

            <Button type="submit" disabled={submitting} className="mt-5 w-full sm:w-auto">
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
        </form>
    )
}