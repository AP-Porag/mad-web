// components/booking/BookingCalendarLoader.tsx
"use client"

import dynamic from "next/dynamic"

import type { BookingCalendarProps } from "@/components/booking/BookingCalendar"

function BookingCalendarSkeleton(): React.JSX.Element {
    return (
        <div
            className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            aria-busy="true"
            aria-label="Loading booking calendar"
        >
            <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-6">
                <div className="h-4 w-40 animate-pulse rounded bg-muted" />
                <div className="hidden h-4 w-28 animate-pulse rounded bg-muted sm:block" />
            </div>
            <div className="grid md:grid-cols-[minmax(0,1fr)_16rem]">
                <div className="p-4 sm:p-6">
                    <div className="mb-5 flex items-center justify-between">
                        <div className="h-6 w-36 animate-pulse rounded bg-muted" />
                        <div className="flex gap-2">
                            <div className="size-9 animate-pulse rounded-lg bg-muted" />
                            <div className="size-9 animate-pulse rounded-lg bg-muted" />
                        </div>
                    </div>
                    <div className="grid grid-cols-7 gap-1.5">
                        {Array.from({ length: 35 }).map((_, index) => (
                            <div key={index} className="h-10 animate-pulse rounded-lg bg-muted sm:h-12" />
                        ))}
                    </div>
                </div>
                <div className="space-y-2 border-t border-border p-4 sm:p-6 md:border-t-0 md:border-l">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div key={index} className="h-10 animate-pulse rounded-lg bg-muted" />
                    ))}
                </div>
            </div>
        </div>
    )
}

const BookingCalendar = dynamic(
    () => import("@/components/booking/BookingCalendar").then((mod) => mod.BookingCalendar),
    { ssr: false, loading: () => <BookingCalendarSkeleton /> },
)

export function BookingCalendarLoader(props: BookingCalendarProps): React.JSX.Element {
    return <BookingCalendar {...props} />
}