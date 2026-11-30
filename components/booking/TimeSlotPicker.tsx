// components/booking/TimeSlotPicker.tsx
"use client"

import { format } from "date-fns"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { ApiSlot } from "@/lib/booking/types"
import { cn } from "@/lib/utils"

type TimeSlotPickerProps = {
    slots: ApiSlot[]
    selectedStart: string | null
    onSelectAction: (slot: ApiSlot) => void
}

const SLOT_BASE =
    "flex h-10 w-full items-center justify-center rounded-lg border text-sm font-medium tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card"

export function TimeSlotPicker({ slots: allSlots, selectedStart, onSelectAction }: TimeSlotPickerProps): React.JSX.Element {
    // Slots inside the minimum-notice window are hidden entirely rather than shown as disabled.
    const slots = allSlots.filter((slot) => slot.available || slot.reason === "booked")

    if (slots.length === 0) {
        return <p className="text-sm text-muted-foreground">No times on this day.</p>
    }

    const openCount = slots.filter((slot) => slot.available).length

    return (
        <div>
            <p className="mb-3 text-xs text-muted-foreground">
                {openCount} open {openCount === 1 ? "slot" : "slots"}
            </p>
            <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:max-h-80 md:grid-cols-1 md:overflow-y-auto md:pr-1">
                {slots.map((slot) => {
                    const label = format(new Date(slot.start), "h:mm a")

                    if (!slot.available) {
                        const reason = "Slot booked"
                        return (
                            <li key={slot.start}>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <span
                                            aria-disabled="true"
                                            aria-label={`${label}, ${reason}`}
                                            className={cn(
                                                SLOT_BASE,
                                                "cursor-not-allowed border-dashed border-border text-muted-foreground/60 line-through decoration-muted-foreground/40",
                                            )}
                                        >
                                            {label}
                                        </span>
                                    </TooltipTrigger>
                                    <TooltipContent>{reason}</TooltipContent>
                                </Tooltip>
                            </li>
                        )
                    }

                    const selected = selectedStart === slot.start
                    return (
                        <li key={slot.start}>
                            <button
                                type="button"
                                onClick={() => onSelectAction(slot)}
                                aria-pressed={selected}
                                className={cn(
                                    SLOT_BASE,
                                    selected
                                        ? "border-accent bg-accent text-white"
                                        : "border-border bg-background text-foreground hover:border-accent hover:text-accent",
                                )}
                            >
                                {label}
                            </button>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}