// app/(marketing)/book/confirmed/page.tsx
import type { Metadata } from "next"

import BookingConfirmation from "@/components/booking/BookingConfirmation"
import { SITE } from "@/lib/site"

export function generateMetadata(): Metadata {
    return {
        title: "Booking confirmed",
        description: "Your call with Mad Brain is confirmed. Check your inbox for the invite.",
        robots: { index: false, follow: false },
        alternates: { canonical: `${SITE.url}/book/confirmed` },
    }
}

export default function BookingConfirmedPage(): React.ReactElement {
    return (
        <main>
            <section className="mx-auto max-w-3xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
                <BookingConfirmation />
            </section>
        </main>
    )
}