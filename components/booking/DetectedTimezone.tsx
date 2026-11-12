// components/booking/DetectedTimezone.tsx
"use client"

import { Globe } from "lucide-react"

import { useBrowserTimeZone } from "@/components/booking/useBrowserTimeZone"
import { timeZoneShortName } from "@/lib/booking/time"

export function DetectedTimezone(): React.JSX.Element {
    const timeZone = useBrowserTimeZone()

    return (
        <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Globe className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                    {timeZone ? timeZone.replace(/_/g, " ") : "Detecting your timezone…"}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                    {timeZone
                        ? `${timeZoneShortName(new Date(), timeZone)} · times adjust automatically`
                        : "Times adjust automatically"}
                </p>
            </div>
        </div>
    )
}