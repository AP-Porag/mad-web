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

const DUMMY_TESTIMONIALS: Testimonial[] = [
    {
        _id: "dummy-1" as unknown as import("mongodb").ObjectId,
        email: "james@logiflow.com",consentToPublish:true,showCompany:true,showName:true,updatedAt: new Date("2024-09-12"),
        firstName: "James", lastInitial: "R.", fullName: "James R.",
        role: "CTO", company: "LogiFlow Inc.", industry: "Logistics",
        projectType: "custom-databases",
        content: "They rebuilt our 9-spreadsheet tracking system into a single web app in under 8 weeks. Our ops team stopped complaining about data on day one.",
        rating: 5, attribution: "initial" as const,
        status: "approved" as const, context: ["general"],
        publishedAt: new Date("2024-09-12"), createdAt: new Date("2024-09-10"),
    },
    {
        _id: "dummy-2" as unknown as import("mongodb").ObjectId,
        firstName: "Sarah", lastInitial: "M.", fullName: "Sarah M.",
        email: "james@logiflow.com",consentToPublish:true,showCompany:true,showName:true,updatedAt: new Date("2024-09-12"),
        role: "Founder", company: "WellNest", industry: "Health & Wellness",
        projectType: "saas-mvp",
        content: "Shipped our SaaS MVP in 10 weeks. The scope was tight and the communication was clear the whole way through. We closed our first paying customer two weeks after launch.",
        rating: 5, attribution: "initial" as const,
        status: "approved" as const, context: ["general", "service:saas-mvp"],
        publishedAt: new Date("2024-08-03"), createdAt: new Date("2024-08-01"),
    },
    {
        _id: "dummy-3" as unknown as import("mongodb").ObjectId,
        firstName: "Daniel", lastInitial: "K.", fullName: "Daniel K.",
        email: "james@logiflow.com",consentToPublish:true,showCompany:true,showName:true,updatedAt: new Date("2024-09-12"),
        role: "Head of Data", company: "PriceWatch", industry: "E-commerce",
        projectType: "web-scraping",
        content: "We needed price data from 40 competitor sites, refreshed daily. They built a pipeline that's been running without intervention for seven months.",
        rating: 5, attribution: "initial" as const,
        status: "approved" as const, context: ["general", "service:web-scraping"],
        publishedAt: new Date("2024-07-18"), createdAt: new Date("2024-07-15"),
    },
    {
        _id: "dummy-4" as unknown as import("mongodb").ObjectId,
        firstName: "Priya", lastInitial: "S.", fullName: "Priya S.",
        email: "james@logiflow.com",consentToPublish:true,showCompany:true,showName:true,updatedAt: new Date("2024-09-12"),
        role: "Operations Manager", company: "HireLoop", industry: "Recruiting",
        projectType: "admin-panels",
        content: "The admin dashboard replaced three separate tools we were paying for. Our recruiters figured it out without any training — that says everything.",
        rating: 5, attribution: "initial" as const,
        status: "approved" as const, context: ["general", "service:admin-panels"],
        publishedAt: new Date("2024-06-05"), createdAt: new Date("2024-06-03"),
    },
    {
        _id: "dummy-5" as unknown as import("mongodb").ObjectId,
        firstName: "Tom", lastInitial: "B.", fullName: "Tom B.",
        email: "james@logiflow.com",consentToPublish:true,showCompany:true,showName:true,updatedAt: new Date("2024-09-12"),
        role: "CEO", company: "FieldOps", industry: "Field Services",
        projectType: "excel-to-web",
        content: "Our quoting process lived in Excel for six years. Mad Brain converted it into a proper web app. Quotes that took 45 minutes now take under 5.",
        rating: 5, attribution: "initial" as const,
        status: "approved" as const, context: ["general", "service:excel-to-web"],
        publishedAt: new Date("2024-05-22"), createdAt: new Date("2024-05-20"),
    },
    {
        _id: "dummy-6" as unknown as import("mongodb").ObjectId,
        firstName: "Lena", lastInitial: "W.", fullName: "Lena W.",
        email: "james@logiflow.com",consentToPublish:true,showCompany:true,showName:true,updatedAt: new Date("2024-09-12"),
        role: "Product Lead", company: "Medtrack", industry: "Healthcare",
        projectType: "api-integration",
        content: "Complex HL7 integrations across three systems. Delivered on time, fully documented. We've handed it off internally with zero issues.",
        rating: 5, attribution: "initial" as const,
        status: "approved" as const, context: ["general", "service:api-integration"],
        publishedAt: new Date("2024-04-14"), createdAt: new Date("2024-04-12"),
    },
    {
        _id: "dummy-7" as unknown as import("mongodb").ObjectId,
        firstName: "Marcus", lastInitial: "T.", fullName: "Marcus T.",
        email: "james@logiflow.com",consentToPublish:true,showCompany:true,showName:true,updatedAt: new Date("2024-09-12"),
        role: "Director of Engineering", company: "Clearview Legal", industry: "Legal",
        projectType: "legacy-modernization",
        content: "They migrated a 12-year-old PHP monolith to a modern stack without a single day of downtime. I genuinely didn't think that was possible.",
        rating: 5, attribution: "initial" as const,
        status: "approved" as const, context: ["general", "service:legacy-modernization"],
        publishedAt: new Date("2024-03-08"), createdAt: new Date("2024-03-06"),
    },
    {
        _id: "dummy-8" as unknown as import("mongodb").ObjectId,
        firstName: "Aisha", lastInitial: "N.", fullName: "Aisha N.",
        email: "james@logiflow.com",consentToPublish:true,showCompany:true,showName:true,updatedAt: new Date("2024-09-12"),
        role: "Founder", company: "RouteMind", industry: "Logistics",
        projectType: "ai-integration",
        content: "They built an AI dispatch assistant that reduced our routing decisions from 30 minutes to under 3. Practical AI, not demo-ware.",
        rating: 5, attribution: "initial" as const,
        status: "approved" as const, context: ["general", "service:ai-integration"],
        publishedAt: new Date("2024-02-19"), createdAt: new Date("2024-02-17"),
    },
    {
        _id: "dummy-9" as unknown as import("mongodb").ObjectId,
        firstName: "Chris", lastInitial: "P.", fullName: "Chris P.",
        email: "james@logiflow.com",consentToPublish:true,showCompany:true,showName:true,updatedAt: new Date("2024-09-12"),
        role: "VP Engineering", company: "StoreIQ", industry: "Retail",
        projectType: "database-tuning",
        content: "Postgres queries that were taking 8 seconds are now under 200ms. They diagnosed the bottlenecks in the first session and fixed them in the second.",
        rating: 5, attribution: "initial" as const,
        status: "approved" as const, context: ["general", "service:database-tuning"],
        publishedAt: new Date("2024-01-30"), createdAt: new Date("2024-01-28"),
    },
    {
        _id: "dummy-10" as unknown as import("mongodb").ObjectId,
        firstName: "Nina", lastInitial: "H.", fullName: "Nina H.",
        email: "james@logiflow.com",consentToPublish:true,showCompany:true,showName:true,updatedAt: new Date("2024-09-12"),
        role: "COO", company: "GrowthDesk", industry: "SaaS",
        projectType: "crms-tools",
        content: "We had a CRM that nobody used because it didn't match how our team actually works. Mad Brain rebuilt it around our process. Adoption went from 20% to 95% in a month.",
        rating: 5, attribution: "initial" as const,
        status: "approved" as const, context: ["general", "service:crms-tools"],
        publishedAt: new Date("2023-12-11"), createdAt: new Date("2023-12-09"),
    },
]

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
function filterDummy(context: TestimonialContext, limit: number): Testimonial[] {
    const contexts = context === "general" ? ["general"] : [context, "general"]
    return DUMMY_TESTIMONIALS.filter((t: Testimonial): boolean => {
        // If t.context doesn't exist, return false (can't match)
        if (!t.context) return false
        return t.context.some((c: string): boolean => contexts.includes(c))
    }).slice(0, limit)
}

async function fetchApprovedTestimonials(
    context: TestimonialContext,
    limit: number
): Promise<Testimonial[]> {
    if (!isDbConfigured()) return filterDummy(context, limit)

    const contexts = context === "general" ? ["general"] : [context, "general"]

    try {
        const collection = await getTestimonialsCollection()
        const docs = await collection
            .find({ status: "approved", context: { $in: contexts } })
            .sort({ publishedAt: -1 })
            .limit(limit)
            .toArray()
        const results = docs as Testimonial[]
        return results.length > 0 ? results : filterDummy(context, limit)
    } catch (error) {
        console.warn("[testimonials] query failed:", error)
        return filterDummy(context, limit)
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
            reviewBody: t.content,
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
