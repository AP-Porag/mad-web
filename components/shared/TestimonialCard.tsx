// components/shared/TestimonialCard.tsx
import Image from "next/image"

import { Quote, Star } from "lucide-react"

import { services as SERVICES } from "@/content/services"
import { type Testimonial } from "@/lib/mongodb"
import { cn } from "@/lib/utils"

type TestimonialCardProps = {
    testimonial: Testimonial
    featured?: boolean
}

function resolveName(t: Testimonial): string {
    if (t.attribution === "anonymous") return "Anonymous"
    if (t.attribution === "full") {
        return t.fullName ?? [t.firstName, t.lastInitial].filter(Boolean).join(" ")
    }
    return [t.firstName, t.lastInitial].filter(Boolean).join(" ")
}

function resolveRoleLine(t: Testimonial): string | null {
    if (t.attribution === "anonymous") return t.role ?? null
    if (t.role && t.company) return `${t.role} at ${t.company}`
    if (t.role) return t.role
    if (t.company) return t.company
    return null
}

function resolveProjectLabel(slug?: string): string | null {
    if (!slug) return null
    return SERVICES.find((s) => s.slug === slug)?.title ?? null
}

export function TestimonialCard({
    testimonial,
    featured = false,
}: TestimonialCardProps): React.ReactElement {
    const name = resolveName(testimonial)
    const roleLine = resolveRoleLine(testimonial)
    const projectLabel = resolveProjectLabel(testimonial.projectType)
    const showLogo =
        testimonial.attribution !== "anonymous" &&
        typeof testimonial.logoUrl === "string" &&
        testimonial.logoUrl.startsWith("/")

    return (
        <figure
            className={cn(
                "flex h-full flex-col rounded-xl border border-border bg-card p-6",
                featured && "p-8"
            )}
        >
            <Quote
                className="mb-4 size-6 text-accent"
                strokeWidth={1.5}
                aria-hidden="true"
            />

            {typeof testimonial.rating === "number" && testimonial.rating > 0 ? (
                <div
                    className="mb-4 flex items-center gap-0.5"
                    aria-label={`${testimonial.rating} out of 5 stars`}
                >
                    {[1, 2, 3, 4, 5].map((value) => (
                        <Star
                            key={value}
                            className={cn(
                                "size-4",
                                value <= testimonial.rating!
                                    ? "fill-accent text-accent"
                                    : "text-muted-foreground/40"
                            )}
                            strokeWidth={1.5}
                            aria-hidden="true"
                        />
                    ))}
                </div>
            ) : null}

            <blockquote
                className={cn(
                    "flex-1 font-sans italic leading-relaxed text-foreground",
                    featured ? "text-xl sm:text-2xl" : "text-lg"
                )}
            >
                {testimonial.testimonial}
            </blockquote>

            <figcaption className="mt-6 border-t border-border pt-4">
                <div className="flex items-center gap-3">
                    {showLogo ? (
                        <Image
                            src={testimonial.logoUrl as string}
                            alt={`${testimonial.company ?? name} logo`}
                            width={120}
                            height={40}
                            className="h-8 w-auto max-w-[120px] object-contain"
                        />
                    ) : null}
                    <div>
                        <p className="text-sm font-semibold text-foreground">{name}</p>
                        {roleLine ? (
                            <p className="text-sm text-muted-foreground">{roleLine}</p>
                        ) : null}
                    </div>
                </div>

                {projectLabel ? (
                    <p className="mt-3 inline-flex rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {projectLabel}
                    </p>
                ) : null}
            </figcaption>
        </figure>
    )
}