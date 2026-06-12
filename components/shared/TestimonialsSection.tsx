// components/shared/TestimonialsSection.tsx
import { SITE } from "@/lib/site"
import {
    getTestimonialsCollection,
    isDbConfigured,
    type Testimonial,
} from "@/lib/mongodb"
import { cn } from "@/lib/utils"

import { JsonLd } from "@/components/shared/JsonLd"
import { TestimonialCard } from "@/components/shared/TestimonialCard"

type TestimonialContext =
    | "general"
    | `service:${string}`
    | `industry:${string}`
    | `tool:${string}`

type TestimonialsSectionProps = {
    context: TestimonialContext
    limit?: number
    variant?: "grid" | "carousel" | "single-featured"
    heading?: string
}

async function fetchApprovedTestimonials(
    context: TestimonialContext,
    limit: number
): Promise<Testimonial[]> {
    if (!isDbConfigured()) return []

    const contexts = context === "general" ? ["general"] : [context, "general"]

    try {
        const collection = getTestimonialsCollection()
        const docs = await collection
            .find({ status: "approved", context: { $in: contexts } })
            .sort({ publishedAt: -1 })
            .limit(limit)
            .toArray()
        return docs as Testimonial[]
    } catch (error) {
        console.warn("[testimonials] query failed:", error)
        return []
    }
}

function displayName(t: Testimonial): string {
    if (t.attribution === "anonymous") return "Anonymous"
    if (t.attribution === "full") {
        return t.fullName ?? [t.firstName, t.lastInitial].filter(Boolean).join(" ")
    }
    return [t.firstName, t.lastInitial].filter(Boolean).join(" ")
}

function buildReviewJsonLd(testimonials: Testimonial[]): Record<string, unknown>[] {
    return testimonials.map((t) => {
        const review: Record<string, unknown> = {
            "@context": "https://schema.org",
            "@type": "Review",
            itemReviewed: {
                "@type": "Organization",
                name: SITE.name,
                url: SITE.url,
            },
            reviewBody: t.testimonial,
            author: { "@type": "Person", name: displayName(t) },
        }
        if (t.rating && t.rating > 0) {
            review.reviewRating = {
                "@type": "Rating",
                ratingValue: t.rating,
                bestRating: 5,
                worstRating: 1,
            }
        }
        if (t.publishedAt) {
            review.datePublished = new Date(t.publishedAt).toISOString()
        }
        return review
    })
}

export async function TestimonialsSection({
    context,
    limit = 6,
    variant = "grid",
    heading = "In their words",
}: TestimonialsSectionProps): Promise<React.ReactElement | null> {
    const testimonials = await fetchApprovedTestimonials(context, limit)
    if (testimonials.length === 0) return null

    const reviewSchema = buildReviewJsonLd(testimonials)

    return (
        <section
            aria-label="Client testimonials"
            className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20"
        >
            <JsonLd id="testimonials-reviews" data={reviewSchema} />

            <header className="mb-10 text-center">
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                    Testimonials
                </p>
                <h2 className="mt-3 font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {heading}
                    <span className="text-accent">.</span>
                </h2>
            </header>

            {variant === "single-featured" ? (
                <div className="mx-auto max-w-3xl">
                    <TestimonialCard testimonial={testimonials[0]} featured />
                </div>
            ) : variant === "carousel" ? (
                <div className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0">
                    {testimonials.map((t) => (
                        <div
                            key={String(t._id)}
                            className="min-w-[85%] snap-start sm:min-w-[360px]"
                        >
                            <TestimonialCard testimonial={t} />
                        </div>
                    ))}
                </div>
            ) : (
                <div
                    className={cn(
                        "grid grid-cols-1 gap-6",
                        testimonials.length > 1 && "sm:grid-cols-2",
                        testimonials.length > 2 && "lg:grid-cols-3"
                    )}
                >
                    {testimonials.map((t) => (
                        <TestimonialCard key={String(t._id)} testimonial={t} />
                    ))}
                </div>
            )}
        </section>
    )
}