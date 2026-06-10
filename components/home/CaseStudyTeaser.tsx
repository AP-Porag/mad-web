// components/home/CaseStudyTeaser.tsx
import fs from "node:fs/promises"
import path from "node:path"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { CaseStudyCard } from "@/components/shared/CaseStudyCard"

export type CaseStudyFrontmatter = {
    slug: string
    title: string
    category: string
    outcome: string
    image: string
    publishedAt: string
    readingTime: string
    featured?: boolean
    order?: number
}

const CONTENT_DIR = path.join(process.cwd(), "content", "work")

function parseFrontmatter(raw: string): Record<string, string | boolean | number> {
    const match = raw.match(/^---\s*\n([\s\S]*?)\n---/)
    if (!match) return {}

    const fm: Record<string, string | boolean | number> = {}
    for (const line of match[1].split("\n")) {
        const colon = line.indexOf(":")
        if (colon === -1) continue
        const key = line.slice(0, colon).trim()
        let value = line.slice(colon + 1).trim()
        if (!key) continue
        value = value.replace(/^["']|["']$/g, "")

        if (value === "true") {
            fm[key] = true
        } else if (value === "false") {
            fm[key] = false
        } else if (/^-?\d+(\.\d+)?$/.test(value)) {
            fm[key] = Number(value)
        } else {
            fm[key] = value
        }
    }
    return fm
}

async function getFeaturedCaseStudies(
    limit: number,
): Promise<CaseStudyFrontmatter[]> {
    try {
        const files = await fs.readdir(CONTENT_DIR)
        const mdxFiles = files.filter((f) => f.endsWith(".mdx"))

        const studies: CaseStudyFrontmatter[] = []
        for (const file of mdxFiles) {
            const raw = await fs.readFile(path.join(CONTENT_DIR, file), "utf-8")
            const fm = parseFrontmatter(raw)
            if (!fm.slug || !fm.title) continue
            studies.push({
                slug: String(fm.slug),
                title: String(fm.title),
                category: String(fm.category ?? "Case study"),
                outcome: String(fm.outcome ?? ""),
                image: String(fm.image ?? `/images/work/${fm.slug}.webp`),
                publishedAt: String(fm.publishedAt ?? ""),
                readingTime: String(fm.readingTime ?? "5 min read"),
                featured: fm.featured === true,
                order: typeof fm.order === "number" ? fm.order : 99,
            })
        }

        return studies
            .filter((s) => s.featured)
            .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
            .slice(0, limit)
    } catch {
        // Graceful degradation: if the directory or files are unavailable, render an empty teaser
        return []
    }
}

export async function CaseStudyTeaser(): Promise<React.JSX.Element | null> {
    const studies = await getFeaturedCaseStudies(3)

    if (studies.length === 0) {
        return null
    }

    return (
        <section
            aria-labelledby="recent-work-heading"
            className="border-b border-border bg-muted/30"
        >
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-2xl">
                        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                            Recent work
                        </p>
                        <h2
                            id="recent-work-heading"
                            className="mt-3 font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
                        >
                            Projects we shipped.
                        </h2>
                        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                            Real software for real teams. Each project ran end-to-end —
                            discovery, build, ship, and ongoing care.
                        </p>
                    </div>
                    <Link
                        href="/work"
                        className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                        See all work
                        <ArrowRight
                            className="size-4 transition-transform group-hover:translate-x-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                        />
                    </Link>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {studies.map((study) => (
                        <CaseStudyCard key={study.slug} study={study} />
                    ))}
                </div>
            </div>
        </section>
    )
}