// content/categories.ts

export type BlogCategorySlug =
  | "services-related"
  | "research-data"
  | "tutorials-guides"
  | "industry-insights"
  | "behind-the-build"

export type BlogCategory = {
  slug: BlogCategorySlug
  label: string
  description: string
  /** Computed at build time from MDX frontmatter — never hardcoded. */
  postCount?: number
}

export const blogCategories: BlogCategory[] = [
  {
    slug: "services-related",
    label: "Services & How-Tos",
    description:
      "Practical guides tied to the work we do: custom databases, Excel-to-web conversions, dashboards, and SaaS builds.",
  },
  {
    slug: "research-data",
    label: "Research & Data",
    description:
      "Original numbers, benchmarks, and findings from projects we've shipped and markets we watch.",
  },
  {
    slug: "tutorials-guides",
    label: "Tutorials & Guides",
    description:
      "Step-by-step technical walkthroughs for developers and technical founders.",
  },
  {
    slug: "industry-insights",
    label: "Industry Insights",
    description:
      "How software buying, building, and pricing is changing — and what it means for your next project.",
  },
  {
    slug: "behind-the-build",
    label: "Behind the Build",
    description:
      "Stories from inside the studio: decisions, trade-offs, and lessons from real projects.",
  },
]

export function getCategoryBySlug(
  slug: string | undefined,
): BlogCategory | undefined {
  if (!slug) return undefined
  return blogCategories.find((c) => c.slug === slug)
}

export function isBlogCategorySlug(value: string): value is BlogCategorySlug {
  return blogCategories.some((c) => c.slug === value)
}