// /lib/work-taxonomy.ts
// Client-safe work category taxonomy. No server-only imports.
// Shared by /lib/mdx.ts (server) and /components/shared/WorkGrid.tsx (client).

export type WorkCategory =
  | "databases-dashboards"
  | "saas-mvps"
  | "web-scraping-data"
  | "ai-integration"
  | "modernization"
  | "mobile"



export type WorkStudyFrontmatter = {
  title: string
  image: string
  slug: string
  category: WorkCategory
  client?: string
  industry: string
  outcome: string
  challenge?: string
  timeline: string
  teamSize: string
  stack: string[]
  heroImage: string
  ogImage?: string
  coverImage?: string
  publishedAt: string
  updatedAt?: string
  metaDescription: string
  featured?: boolean
}

export type WorkStudy = WorkStudyFrontmatter & {
  body: string
  readingTimeMinutes: number
  readingTimeText: string
}

export type WorkStudySummary = Omit<WorkStudy, "body">

type RelatedService = { slug: string; label: string }

export const WORK_CATEGORY_LABELS: Record<WorkCategory, string> = {
  "databases-dashboards": "Databases & Dashboards",
  "saas-mvps": "SaaS & MVPs",
  "web-scraping-data": "Web Scraping & Data",
  "ai-integration": "AI Integration",
  modernization: "Modernization",
  mobile: "Mobile",
}

export const WORK_CATEGORY_ORDER: WorkCategory[] = [
  "databases-dashboards",
  "saas-mvps",
  "web-scraping-data",
  "ai-integration",
  "modernization",
  "mobile",
]

export const WORK_CATEGORY_RELATED_SERVICE: Record<WorkCategory, RelatedService> = {
  "databases-dashboards": { slug: "custom-databases", label: "custom databases" },
  "saas-mvps": { slug: "saas-mvp", label: "SaaS MVP" },
  "web-scraping-data": { slug: "web-scraping", label: "web scraping" },
  "ai-integration": { slug: "ai-integration", label: "AI integration" },
  modernization: { slug: "legacy-modernization", label: "legacy modernization" },
  mobile: { slug: "mobile-apps", label: "mobile apps" },
}
