// app/(marketing)/book/confirmed/page.tsx
import type { Metadata } from "next"
import Link from "next/link"

import { ArrowLeft, CalendarPlus, CheckCircle2, Video } from "lucide-react"

import { Button } from "@/components/ui/button"
import { BOOKING_CONFIG } from "@/content/bookingConfig"
import { buildIcsPath } from "@/lib/booking/links"
import { describeSlot, safeTimeZone } from "@/lib/booking/time"
import { buildMetadata } from "@/lib/seo"

type ConfirmedPageProps = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

const NEXT_STEPS = [
    { title: "Check your inbox", body: "Your confirmation is on its way with the join link and a calendar file." },
    { title: "Jot down the basics", body: "What you're building, who it's for, and where it's stuck. Rough notes are fine." },
    { title: "Join on time", body: "We keep it to 15 minutes and end with a clear next step." },
] as const

function first(value: string | string[] | undefined): string | null {
    if (Array.isArray(value)) return value[0] ?? null
    return value ?? null
}

export async function generateMetadata(): Promise<Metadata> {
    return buildMetadata({
        title: "You're booked",
        description: "Your call with Mad Brain is confirmed. Check your inbox for the details.",
        path: "/book/confirmed",
        noindex: true,
    })
}

export default async function BookingConfirmedPage({ searchParams }: ConfirmedPageProps): Promise<React.JSX.Element> {
    const params = await searchParams
    const start = new Date(first(params.start) ?? "")
    const end = new Date(first(params.end) ?? "")
    const hasSlot = !Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime()) && end > start
    const meetRaw = first(params.meet)
    const meetLink = meetRaw && meetRaw.startsWith("https://") ? meetRaw : null
    const name = (first(params.name) ?? "").slice(0, 80).trim()
    const firstName = name.split(/\s+/)[0] ?? ""
    const timeZone = safeTimeZone(first(params.tz))

    const guest = hasSlot ? describeSlot(start, end, timeZone) : null
    const host = hasSlot ? describeSlot(start, end, BOOKING_CONFIG.timezone) : null
    const icsHref = hasSlot
        ? buildIcsPath({ start: start.toISOString(), end: end.toISOString(), meetLink, name: name || null })
        : null

    return (
        <section aria-labelledby="confirmed-heading" className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-accent/10 text-accent dark:bg-accent/15">
                <CheckCircle2 className="size-7" strokeWidth={1.5} aria-hidden="true" />
            </span>

            <p className="mt-8 text-xs font-medium uppercase tracking-wider text-accent">Confirmed</p>
            <h1
                id="confirmed-heading"
                className="mt-3 font-mono text-4xl font-semibold tracking-[-0.02em] text-foreground sm:text-5xl"
            >
                You&apos;re booked<span className="text-accent">.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {firstName ? `Thanks, ${firstName}. ` : ""}Check your inbox for the confirmation and calendar invite.
            </p>

            {guest && host && (
                <dl className="mt-10 divide-y divide-border rounded-xl border border-border bg-card">
                    <DetailRow label="Date" value={guest.date} />
                    <DetailRow label="Time" value={`${guest.time} – ${guest.endTime} (${guest.zone})`} />
                    <DetailRow label="Length" value={`${BOOKING_CONFIG.slotDurationMinutes} minutes`} />
                    <DetailRow label="Where" value={BOOKING_CONFIG.meetingPlatform} />
                    <DetailRow label="Our time" value={`${host.time} · ${BOOKING_CONFIG.timezoneLabel}`} muted />
                </dl>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {meetLink && (
                    <Button asChild>
                        {/* External meeting URL */}
                        <a href={meetLink} target="_blank" rel="noopener noreferrer">
                            <Video className="size-4" strokeWidth={1.5} aria-hidden="true" />
                            Join on {BOOKING_CONFIG.meetingPlatform}
                        </a>
                    </Button>
                )}
                {icsHref && (
                    <Button asChild variant="outline">
                        {/* File download from an API route — <a download>, not a client-side Link */}
                        <a href={icsHref} download="mad-brain-call.ics">
                            <CalendarPlus className="size-4" strokeWidth={1.5} aria-hidden="true" />
                            Add to calendar
                        </a>
                    </Button>
                )}
                <Button asChild variant="ghost">
                    <Link href="/">
                        <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
                        Back to homepage
                    </Link>
                </Button>
            </div>

            <div className="mt-14">
                <h2 className="text-base font-semibold text-foreground">What happens next</h2>
                <ol className="mt-5 space-y-5">
                    {NEXT_STEPS.map((item, index) => (
                        <li key={item.title} className="flex gap-4">
                            <span className="font-mono text-sm font-semibold text-accent tabular-nums">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <div>
                                <p className="text-sm font-semibold text-foreground">{item.title}</p>
                                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>

            <p className="mt-12 text-sm text-muted-foreground">
                Need to reschedule? Reply to your confirmation email or write to{" "}
                <a
                    href={`mailto:${BOOKING_CONFIG.hostEmail}`}
                    className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                    {BOOKING_CONFIG.hostEmail}
                </a>
                .
            </p>
        </section>
    )
}

type DetailRowProps = {
    label: string
    value: string
    muted?: boolean
}

function DetailRow({ label, value, muted = false }: DetailRowProps): React.JSX.Element {
    return (
        <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-6">
            <dt className="w-24 shrink-0 text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</dt>
            <dd className={muted ? "text-sm text-muted-foreground" : "text-sm font-medium text-foreground"}>{value}</dd>
        </div>
    )
}