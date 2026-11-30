// components/booking/BookingCalendar.tsx
"use client"

import { useEffect, useMemo, useState } from "react"

import {
    addDays,
    addMonths,
    eachDayOfInterval,
    endOfDay,
    endOfMonth,
    endOfWeek,
    format,
    isBefore,
    isSameMonth,
    isToday,
    startOfDay,
    startOfMonth,
    startOfWeek,
} from "date-fns"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
    ArrowLeft,
    CalendarX2,
    Check,
    ChevronLeft,
    ChevronRight,
    Clock,
    Globe,
    RotateCw,
    Video,
} from "lucide-react"

import { BookingForm } from "@/components/booking/BookingForm"
import { TimeSlotPicker } from "@/components/booking/TimeSlotPicker"
import { useBrowserTimeZone } from "@/components/booking/useBrowserTimeZone"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import type { ApiSlot, BookingMode, BookingSource, SlotsResponse } from "@/lib/booking/types"
import { cn } from "@/lib/utils"

export type BookingCalendarProps = {
    daysOut: number
    durationMinutes: number
    meetingPlatform: string
    contactEmail: string
    source: BookingSource
    estimateToken?: string
}

type LoadStatus = "loading" | "ready" | "error"
type Step = "pick" | "details"
type DayState = "outside" | "past" | "beyond" | "available" | "full" | "closed"

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const
const WEEK_OPTIONS = { weekStartsOn: 1 } as const

const DAY_BASE =
    "relative flex h-10 w-full items-center justify-center rounded-lg text-sm tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:h-12"

function keyOf(day: Date): string {
    return format(day, "yyyy-MM-dd")
}

function dateFromKey(key: string): Date {
    return new Date(`${key}T00:00:00`)
}

export function BookingCalendar({
    daysOut,
    durationMinutes,
    meetingPlatform,
    contactEmail,
    source,
    estimateToken,
}: BookingCalendarProps): React.JSX.Element {
    const reduceMotion = useReducedMotion()
    const browserTimeZone = useBrowserTimeZone()
    const timeZone = browserTimeZone ?? "UTC"

    const [today] = useState<Date>(() => startOfDay(new Date()))
    const lastBookableDay = useMemo(() => addDays(today, daysOut), [today, daysOut])

    const [visibleMonth, setVisibleMonth] = useState<Date>(() => startOfMonth(new Date()))
    const [direction, setDirection] = useState<number>(1)
    const [status, setStatus] = useState<LoadStatus>("loading")
    const [mode, setMode] = useState<BookingMode>("google")
    const [slots, setSlots] = useState<ApiSlot[]>([])
    const [reloadKey, setReloadKey] = useState<number>(0)
    const [selectedDate, setSelectedDate] = useState<string | null>(null)
    const [selectedSlot, setSelectedSlot] = useState<ApiSlot | null>(null)
    const [step, setStep] = useState<Step>("pick")

    const gridDays = useMemo(
        () =>
            eachDayOfInterval({
                start: startOfWeek(startOfMonth(visibleMonth), WEEK_OPTIONS),
                end: endOfWeek(endOfMonth(visibleMonth), WEEK_OPTIONS),
            }),
        [visibleMonth],
    )

    useEffect(() => {
        const controller = new AbortController()
        const from = startOfWeek(startOfMonth(visibleMonth), WEEK_OPTIONS)
        const to = endOfDay(endOfWeek(endOfMonth(visibleMonth), WEEK_OPTIONS))

        const load = async (): Promise<void> => {
            setStatus("loading")
            try {
                const params = new URLSearchParams({ from: from.toISOString(), to: to.toISOString() })
                const res = await fetch(`/api/book/slots?${params.toString()}`, {
                    cache: "no-store",
                    signal: controller.signal,
                })
                const data = (await res.json()) as SlotsResponse
                if (!res.ok) throw new Error(data.error ?? "slots_failed")
                setMode(data.mode)
                setSlots(data.slots)
                setStatus("ready")
            } catch {
                if (controller.signal.aborted) return
                setSlots([])
                setStatus("error")
            }
        }

        void load()
        return () => controller.abort()
    }, [visibleMonth, reloadKey])

    const slotsByDate = useMemo(() => {
        const map = new Map<string, ApiSlot[]>()
        for (const slot of slots) {
            const key = keyOf(new Date(slot.start))
            const list = map.get(key)
            if (list) list.push(slot)
            else map.set(key, [slot])
        }
        return map
    }, [slots])

    const getDayState = (day: Date): DayState => {
        if (!isSameMonth(day, visibleMonth)) return "outside"
        if (isBefore(day, today)) return "past"
        if (isBefore(lastBookableDay, day)) return "beyond"
        const list = slotsByDate.get(keyOf(day)) ?? []
        if (list.some((slot) => slot.available)) return "available"
        if (list.length > 0) return "full"
        return "closed"
    }

    const dayReason = (state: DayState): string | null => {
        if (state === "full") return "Fully booked"
        if (state === "closed") return "No availability"
        if (state === "beyond") return `Bookable up to ${daysOut} days ahead`
        return null
    }

    const firstAvailableKey = useMemo(() => {
        if (status !== "ready") return null
        for (const day of gridDays) {
            if (!isSameMonth(day, visibleMonth)) continue
            if (isBefore(day, today) || isBefore(lastBookableDay, day)) continue
            const list = slotsByDate.get(keyOf(day))
            if (list?.some((slot) => slot.available)) return keyOf(day)
        }
        return null
    }, [status, gridDays, visibleMonth, today, lastBookableDay, slotsByDate])

    const activeDate = selectedDate ?? firstAvailableKey
    const activeSlots = activeDate ? slotsByDate.get(activeDate) ?? [] : []

    const prevDisabled = !isBefore(startOfMonth(today), visibleMonth)
    const nextDisabled = isBefore(lastBookableDay, startOfMonth(addMonths(visibleMonth, 1)))

    const changeMonth = (delta: number): void => {
        if ((delta < 0 && prevDisabled) || (delta > 0 && nextDisabled)) return
        setDirection(delta)
        setVisibleMonth((month) => startOfMonth(addMonths(month, delta)))
        setSelectedDate(null)
        setSelectedSlot(null)
    }

    const handleSelectDate = (key: string): void => {
        setSelectedDate(key)
        setSelectedSlot(null)
    }

    const handleSelectSlot = (slot: ApiSlot): void => {
        setSelectedSlot(slot)
        setStep("details")
    }

    const handleBack = (): void => {
        setStep("pick")
    }

    const handleSlotTaken = (): void => {
        setSelectedSlot(null)
        setStep("pick")
        setReloadKey((value) => value + 1)
    }

    const fade = {
        initial: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 },
        animate: { opacity: 1, y: 0 },
        exit: reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 },
        transition: { duration: reduceMotion ? 0 : 0.18, ease: "easeOut" as const },
    }

    if (status === "ready" && mode === "unavailable") {
        return (
            <div className="rounded-2xl border border-border bg-card p-6 text-sm text-muted-foreground shadow-sm sm:p-8">
                Online booking is being set up. Email{" "}
                <a href={`mailto:${contactEmail}`} className="font-medium text-accent underline-offset-4 hover:underline">
                    {contactEmail}
                </a>{" "}
                and we&apos;ll schedule your call.
            </div>
        )
    }

    const showDetails = step === "details" && selectedSlot !== null

    return (
        <TooltipProvider delayDuration={120}>
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
                    <ol className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider" aria-label="Booking steps">
                        <StepPill index={1} label="Pick a time" active={!showDetails} done={showDetails} />
                        <li aria-hidden="true" className="h-px w-5 bg-border sm:w-8" />
                        <StepPill index={2} label="Your details" active={showDetails} done={false} />
                    </ol>
                    <span className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:inline-flex">
                        <Video className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                        {durationMinutes} min · {meetingPlatform}
                    </span>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                    {showDetails && selectedSlot ? (
                        <motion.div key="details" {...fade} className="grid md:grid-cols-[16rem_minmax(0,1fr)]">
                            <aside className="border-b border-border p-4 sm:p-6 md:border-r md:border-b-0" aria-label="Selected time">
                                <button
                                    type="button"
                                    onClick={handleBack}
                                    className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                                >
                                    <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
                                    Change time
                                </button>
                                <p className="mt-6 text-xs font-medium uppercase tracking-wider text-accent">Your call</p>
                                <p className="mt-2 font-mono text-lg font-semibold tracking-tight text-foreground">
                                    {format(new Date(selectedSlot.start), "EEEE, MMM d")}
                                </p>
                                <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                                    {format(new Date(selectedSlot.start), "h:mm a")}
                                </p>
                                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                                    <li className="flex items-center gap-2.5">
                                        <Clock className="size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                                        {durationMinutes} minutes · ends {format(new Date(selectedSlot.end), "h:mm a")}
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Video className="size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                                        {mode === "google" ? `${meetingPlatform} link sent on booking` : meetingPlatform}
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <Globe className="size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                                        <span className="truncate">{timeZone.replace(/_/g, " ")}</span>
                                    </li>
                                </ul>
                            </aside>
                            <BookingForm
                                slot={selectedSlot}
                                timeZone={timeZone}
                                contactEmail={contactEmail}
                                source={source}
                                estimateToken={estimateToken}
                                onSlotTakenAction={handleSlotTaken}
                            />
                        </motion.div>
                    ) : (
                        <motion.div key="pick" {...fade} className="grid md:grid-cols-[minmax(0,1fr)_16rem]">
                            <section className="p-4 sm:p-6" aria-label="Choose a date">
                                <div className="mb-5 flex items-center justify-between gap-3">
                                    <h2 className="font-mono text-lg font-semibold tracking-tight text-foreground" aria-live="polite">
                                        {format(visibleMonth, "MMMM yyyy")}
                                    </h2>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="icon"
                                            onClick={() => changeMonth(-1)}
                                            disabled={prevDisabled}
                                            aria-label="Previous month"
                                        >
                                            <ChevronLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="icon"
                                            onClick={() => changeMonth(1)}
                                            disabled={nextDisabled}
                                            aria-label="Next month"
                                        >
                                            <ChevronRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
                                        </Button>
                                    </div>
                                </div>

                                <div className="mb-2 grid grid-cols-7 gap-1.5 text-center">
                                    {WEEKDAYS.map((weekday) => (
                                        <span key={weekday} className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                                            {weekday}
                                        </span>
                                    ))}
                                </div>

                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                        key={format(visibleMonth, "yyyy-MM")}
                                        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: 14 * direction }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -14 * direction }}
                                        transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
                                        className="grid grid-cols-7 gap-1.5"
                                        aria-busy={status === "loading"}
                                    >
                                        {gridDays.map((day) => {
                                            const key = keyOf(day)
                                            const state = getDayState(day)
                                            const dayLabel = format(day, "d")
                                            const longLabel = format(day, "EEEE, MMMM d")

                                            if (state === "outside") {
                                                return <div key={key} aria-hidden="true" className="h-10 sm:h-12" />
                                            }

                                            if (status === "loading" && state !== "past") {
                                                return <div key={key} aria-hidden="true" className="h-10 animate-pulse rounded-lg bg-muted sm:h-12" />
                                            }

                                            if (state === "available") {
                                                const selected = activeDate === key
                                                return (
                                                    <button
                                                        key={key}
                                                        type="button"
                                                        onClick={() => handleSelectDate(key)}
                                                        aria-pressed={selected}
                                                        aria-label={`${longLabel}, times available`}
                                                        className={cn(
                                                            DAY_BASE,
                                                            selected
                                                                ? "bg-accent font-semibold text-white shadow-sm"
                                                                : "bg-accent/10 font-semibold text-foreground hover:bg-accent/20 dark:bg-accent/15 dark:hover:bg-accent/25",
                                                        )}
                                                    >
                                                        {dayLabel}
                                                        {isToday(day) && (
                                                            <span
                                                                aria-hidden="true"
                                                                className={cn("absolute bottom-1.5 size-1 rounded-full", selected ? "bg-white" : "bg-accent")}
                                                            />
                                                        )}
                                                    </button>
                                                )
                                            }

                                            const reason = dayReason(state)
                                            const cell = (
                                                <span
                                                    aria-disabled="true"
                                                    aria-label={reason ? `${longLabel}, ${reason}` : longLabel}
                                                    className={cn(
                                                        DAY_BASE,
                                                        "cursor-default text-muted-foreground/45",
                                                        state === "full" && "text-muted-foreground/70 line-through decoration-muted-foreground/40",
                                                    )}
                                                >
                                                    {dayLabel}
                                                    {isToday(day) && (
                                                        <span aria-hidden="true" className="absolute bottom-1.5 size-1 rounded-full bg-muted-foreground/50" />
                                                    )}
                                                </span>
                                            )

                                            if (!reason) return <div key={key}>{cell}</div>

                                            return (
                                                <Tooltip key={key}>
                                                    <TooltipTrigger asChild>{cell}</TooltipTrigger>
                                                    <TooltipContent>{reason}</TooltipContent>
                                                </Tooltip>
                                            )
                                        })}
                                    </motion.div>
                                </AnimatePresence>
                            </section>

                            <section className="border-t border-border p-4 sm:p-6 md:border-t-0 md:border-l" aria-label="Choose a time">
                                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Available times</p>
                                <p className="mt-1 mb-4 text-sm font-semibold text-foreground">
                                    {activeDate ? format(dateFromKey(activeDate), "EEEE, MMM d") : format(visibleMonth, "MMMM")}
                                </p>

                                {status === "loading" ? (
                                    <div className="space-y-2" aria-hidden="true">
                                        {Array.from({ length: 6 }).map((_, index) => (
                                            <div key={index} className="h-10 animate-pulse rounded-lg bg-muted" />
                                        ))}
                                    </div>
                                ) : status === "error" ? (
                                    <div className="rounded-xl border border-dashed border-border p-4 text-center">
                                        <p className="text-sm text-muted-foreground">We couldn&apos;t load available times.</p>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            className="mt-3"
                                            onClick={() => setReloadKey((value) => value + 1)}
                                        >
                                            <RotateCw className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                                            Try again
                                        </Button>
                                    </div>
                                ) : !activeDate ? (
                                    <div className="rounded-xl border border-dashed border-border p-4 text-center">
                                        <CalendarX2 className="mx-auto size-5 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                                        <p className="mt-2 text-sm text-muted-foreground">No open times in {format(visibleMonth, "MMMM")}.</p>
                                        {!nextDisabled && (
                                            <Button type="button" variant="outline" size="sm" className="mt-3" onClick={() => changeMonth(1)}>
                                                Check {format(addMonths(visibleMonth, 1), "MMMM")}
                                                <ChevronRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                                            </Button>
                                        )}
                                    </div>
                                ) : (
                                    <motion.div
                                        key={activeDate}
                                        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: reduceMotion ? 0 : 0.16, ease: "easeOut" }}
                                    >
                                        <TimeSlotPicker
                                            slots={activeSlots}
                                            selectedStart={selectedSlot?.start ?? null}
                                            onSelectAction={handleSelectSlot}
                                        />
                                    </motion.div>
                                )}
                            </section>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex items-start gap-1.5 border-t border-border bg-muted/40 px-4 py-3 text-xs leading-relaxed text-muted-foreground sm:px-6">
                    <Globe className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>
                        All times are shown in your local time
                        {browserTimeZone ? (
                            <>
                                {" "}
                                (<span className="font-medium text-foreground">{browserTimeZone.replace(/_/g, " ")}</span>)
                            </>
                        ) : null}
                        . Your confirmation email and calendar invite will use the same time.
                    </span>
                </div>
            </div>
        </TooltipProvider>
    )
}

type StepPillProps = {
    index: number
    label: string
    active: boolean
    done: boolean
}

function StepPill({ index, label, active, done }: StepPillProps): React.JSX.Element {
    return (
        <li className={cn("flex items-center gap-2", active || done ? "text-foreground" : "text-muted-foreground")}>
            <span
                className={cn(
                    "flex size-5 items-center justify-center rounded-full text-[10px] font-semibold",
                    active && "bg-accent text-white",
                    done && "bg-foreground text-background",
                    !active && !done && "border border-border text-muted-foreground",
                )}
            >
                {done ? <Check className="size-3" strokeWidth={2} aria-hidden="true" /> : index}
            </span>
            <span className={cn(!active && "hidden sm:inline")}>{label}</span>
        </li>
    )
}