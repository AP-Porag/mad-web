// components/shared/TestimonialsSection.tsx
export type TestimonialsContext =
    | "general"
    | `service:${string}`
    | `industry:${string}`
    | `tool:${string}`

export type TestimonialsVariant = "grid" | "carousel" | "single-featured"

type TestimonialsSectionProps = {
    context: TestimonialsContext
    limit?: number
    variant?: TestimonialsVariant
}

export function TestimonialsSection(
    _props: TestimonialsSectionProps,
): React.JSX.Element | null {
    return null
}