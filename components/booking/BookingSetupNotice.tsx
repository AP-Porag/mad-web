// components/booking/BookingSetupNotice.tsx
import { CalendarClock, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"

type BookingSetupNoticeProps = {
    email: string
}

export function BookingSetupNotice({ email }: BookingSetupNoticeProps): React.JSX.Element {
    return (
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <span className="flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent dark:bg-accent/15">
                <CalendarClock className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-lg font-semibold text-foreground">Online booking is being set up</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                Email us with a couple of times that suit you. We&apos;ll get your call on the calendar within
                one business day.
            </p>
            <Button asChild className="mt-6">
                {/* mailto is an external scheme — <a> is correct here */}
                <a href={`mailto:${email}?subject=${encodeURIComponent("Call request")}`}>
                    <Mail className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    Email {email}
                </a>
            </Button>
        </div>
    )
}