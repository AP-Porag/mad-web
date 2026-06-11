// components/booking/BookingConfirmation.tsx
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

import { CalendarPlus, CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"

type StoredBooking = {
    slotStart?: string
    meetingLink?: string
    ics?: string
}

export default function BookingConfirmation(): React.ReactElement {
    const [booking, setBooking] = useState<StoredBooking | null>(null)

    useEffect(() => {
        try {
            const raw = sessionStorage.getItem("madbrain_booking")
            if (raw) setBooking(JSON.parse(raw) as StoredBooking)
        } catch {
            // No stored booking — render the generic confirmation
        }
    }, [])

    function downloadIcs(): void {
        if (!booking?.ics) return
        const bytes = Uint8Array.from(atob(booking.ics), (c) => c.charCodeAt(0))
        const blob = new Blob([bytes], { type: "text/calendar" })
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = "mad-brain-call.ics"
        a.click()
        URL.revokeObjectURL(url)
    }

    const slotLabel = booking?.slotStart
        ? new Date(booking.slotStart).toLocaleString(undefined, {
            weekday: "long",
            month: "long",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
        })
        : null

    return (
        <div className="flex flex-col items-center text-center">
            <CheckCircle2
                className="mb-6 size-12 text-accent"
                strokeWidth={1.5}
                aria-hidden="true"
            />
            <h1 className="font-mono text-3xl font-semibold tracking-tight sm:text-4xl">
                You&apos;re booked<span className="text-accent">.</span>
            </h1>
            <p className="mt-4 max-w-md text-muted-foreground">
                Check your inbox for the calendar invite.
                {slotLabel && (
                    <>
                        {" "}
                        We&apos;ll see you on <span className="font-medium text-foreground">{slotLabel}</span>.
                    </>
                )}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {booking?.ics && (
                    <Button onClick={downloadIcs} variant="outline">
                        <CalendarPlus className="size-4" strokeWidth={1.5} aria-hidden="true" />
                        Add to Apple Calendar
                    </Button>
                )}
                <Button asChild>
                    <Link href="/">Back to homepage</Link>
                </Button>
            </div>
        </div>
    )
}