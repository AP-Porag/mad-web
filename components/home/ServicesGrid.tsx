// components/home/ServicesGrid.tsx
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { ServiceCard } from "@/components/shared/ServiceCard"
import { services } from "@/content/services"

export function ServicesGrid(): React.JSX.Element {
    const homepageServices = services.slice(0, 6)

    return (
        <section
            aria-labelledby="services-heading"
            className="border-b border-border"
        >
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-2xl">
                        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                            What we build
                        </p>
                        <h2
                            id="services-heading"
                            className="mt-3 font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
                        >
                            Six things we do best.
                        </h2>
                        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                            Everything else, we still do — but these are the highest-value
                            services for the teams we work with.
                        </p>
                    </div>
                    <Link
                        href="/services"
                        className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                        See all services
                        <ArrowRight
                            className="size-4 transition-transform group-hover:translate-x-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                        />
                    </Link>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {homepageServices.map((service, index) => (
                        <ServiceCard
                            key={service.id}
                            service={service}
                            variant={index === 0 ? "flagship" : "default"}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}