// components/booking/BookingCalendar.tsx
"use client"

import { useCallback, useEffect, useMemo, useState } from "react"

import { motion, AnimatePresence } from "motion/react"
import { addDays, format, isSameDay, startOfDay } from "date-fns"
import { CalendarDays } from "lucide-react"

import { BOOKING_CONFIG } from "@/content/bookingConfig"
import { cn } from "@/lib/utils"
import type { Slot } from "@/lib/booking"
import TimeSlotPicker from "@/components/booking/TimeSlotPicker"
import BookingForm from "@/components/booking/BookingForm"

type BookingCalendarProps = {
    /** Override the visible window (e.g. 7 for estimator landings) */
    daysOut?: number
    source?: "direct" | "estimator_email" | "contact_form"
    estimateId?: string
}

type SlotsResponse = {
    ok: boolean
    slots?: Slot[]
}

export default function BookingCalendar({
    daysOut = BOOKING_CONFIG.daysOutMaximum,
    source = "direct",
    estimateId,
}: BookingCalendarProps): React.ReactElement {
    const [selectedDate, setSelectedDate] = useState<Date | null>(null)
    const [slots, setSlots] = useState<Slot[]>([])
    const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null)
    const [loadingSlots, setLoadingSlots] = useState<boolean>(false)
    const [timezone, setTimezone] = useState<string>("UTC")

    useEffect(() => {
        setTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone)
    }, [])

    const days = useMemo<Date[]>(() => {
        const today = startOfDay(new Date())
        return Array.from({ length: Math.min(daysOut, BOOKING_CONFIG.daysOutMaximum) }, (_, i) =>
            addDays(today, i)
        )
    }, [daysOut])

    const isDayDisabled = useCallback((day: Date): boolean => {
        if (!BOOKING_CONFIG.workingHours[day.getDay()]) return true
        return BOOKING_CONFIG.blockoutDates.includes(format(day, "yyyy-MM-dd"))
    }, [])

    const selectDate = useCallback(async (day: Date): Promise<void> => {
        setSelectedDate(day)
        setSelectedSlot(null)
        setLoadingSlots(true)
        try {
            const res = await fetch(`/api/book/slots?date=${format(day, "yyyy-MM-dd")}`)
            const data = (await res.json()) as SlotsResponse
            setSlots(data.ok && data.slots ? data.slots : [])
        } catch {
            setSlots([])
        } finally {
            setLoadingSlots(false)
        }
    }, [])

    return (
        <div className="flex flex-col gap-6">
            <section aria-label="Pick a date">
                <h2 className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    <CalendarDays className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    Pick a date
                </h2>
                <div className="grid grid-cols-7 gap-1.5">
                    {days.map((day) => {
                        const disabled = isDayDisabled(day)
                        const isSelected = selectedDate !== null && isSameDay(day, selectedDate)
                        return (
                            <button
                                key={day.toISOString()}
                                type="button"
                                disabled={disabled}
                                onClick={() => void selectDate(day)}
                                aria-pressed={isSelected}
                                aria-label={format(day, "EEEE, MMMM d")}
                                className={cn(
                                    "flex flex-col items-center rounded-lg border py-2 transition-colors duration-150",
                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                                    disabled &&
                                    "cursor-not-allowed border-transparent text-muted-foreground/40",
                                    !disabled &&
                                    !isSelected &&
                                    "border-border bg-background text-foreground hover:border-accent/50",
                                    isSelected && "border-accent bg-accent text-white"
                                )}
                            >
                                <span className="text-[10px] font-medium uppercase tracking-wider">
                                    {format(day, "EEE")}
                                </span>
                                <span className="text-sm font-semibold">{format(day, "d")}</span>
                            </button>
                        )
                    })}
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                    Times shown in your timezone: <span className="font-medium text-foreground">{timezone}</span>
                </p>
            </section>

            <AnimatePresence mode="wait">
                {selectedDate !== null && (
                    <motion.section
                        key={selectedDate.toISOString()}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        aria-label="Pick a time"
                    >
                        <h2 className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Available times — {format(selectedDate, "EEEE, MMM d")}
                        </h2>
                        <TimeSlotPicker
                            slots={slots}
                            selectedStart={selectedSlot?.start ?? null}
                            onSelect={setSelectedSlot}
                            loading={loadingSlots}
                        />
                    </motion.section>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {selectedSlot !== null && (
                    <motion.div
                        key={selectedSlot.start}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                    >
                        <BookingForm
                            slot={selectedSlot}
                            timezone={timezone}
                            source={source}
                            estimateId={estimateId}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}