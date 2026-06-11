// components/booking/TimeSlotPicker.tsx
"use client"

import { cn } from "@/lib/utils"
import type { Slot } from "@/lib/booking"

type TimeSlotPickerProps = {
    slots: Slot[]
    selectedStart: string | null
    onSelect: (slot: Slot) => void
    loading: boolean
}

export default function TimeSlotPicker({
    slots,
    selectedStart,
    onSelect,
    loading,
}: TimeSlotPickerProps): React.ReactElement {
    if (loading) {
        return (
            <div
                className="grid grid-cols-3 gap-2 md:grid-cols-4"
                role="status"
                aria-label="Loading available times"
            >
                {Array.from({ length: 8 }).map((_, i) => (
                    <div
                        key={i}
                        className="h-10 animate-pulse rounded-lg bg-muted"
                        aria-hidden="true"
                    />
                ))}
            </div>
        )
    }

    if (slots.length === 0) {
        return (
            <p className="rounded-lg border border-border bg-muted/40 px-4 py-6 text-center text-sm text-muted-foreground">
                No open times on this day. Try another date.
            </p>
        )
    }

    return (
        <div
            className="grid max-h-72 grid-cols-3 gap-2 overflow-y-auto pr-1 md:grid-cols-4"
            role="listbox"
            aria-label="Available time slots"
        >
            {slots.map((slot) => {
                const isSelected = selectedStart === slot.start
                const label = new Date(slot.start).toLocaleTimeString(undefined, {
                    hour: "numeric",
                    minute: "2-digit",
                })
                return (
                    <button
                        key={slot.start}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => onSelect(slot)}
                        className={cn(
                            "rounded-lg border px-2 py-2.5 text-sm font-medium transition-colors duration-150",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                            isSelected
                                ? "border-accent bg-accent text-white"
                                : "border-border bg-background text-foreground hover:border-accent/50 hover:text-accent"
                        )}
                    >
                        {label}
                    </button>
                )
            })}
        </div>
    )
}