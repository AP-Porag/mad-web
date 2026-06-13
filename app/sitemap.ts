// app/sitemap.ts
import fs from "node:fs"
import path from "node:path"
import type { MetadataRoute } from "next"

import { services as SERVICES } from "@/content/services"
import { getLiveTools } from "@/content/tools"
const TOOLS = getLiveTools()
import { SITE } from "@/lib/site"

type ChangeFrequency =
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never"

type Entry = {
    url: string
    lastModified: Date
    changeFrequency: ChangeFrequency
    priority: number
}

const STATIC_ROUTES: ReadonlyArray<{
    path: string
    changeFrequency: ChangeFrequency
    priority: number
}> = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/services", changeFrequency: "monthly", priority: 0.9 },
    { path: "/work", changeFrequency: "weekly", priority: 0.85 },
    { path: "/blog", changeFrequency: "daily", priority: 0.85 },
    { path: "/tools", changeFrequency: "monthly", priority: 0.7 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
    { path: "/process", changeFrequency: "monthly", priority: 0.7 },
    { path: "/book", changeFrequency: "monthly", priority: 0.6 },
    { path: "/share-your-experience", changeFrequency: "yearly", priority: 0.3 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
    { path: "/cookies", changeFrequency: "yearly", priority: 0.3 },
    {
    path: `${SITE.url}/book`,
    // lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  },
]

function readMdxSlugs(
    contentDir: string,
): Array<{ slug: string; lastModified: Date }> {
    const dir = path.join(process.cwd(), contentDir)
    if (!fs.existsSync(dir)) return []

    return fs
        .readdirSync(dir)
        .filter((file) => file.endsWith(".mdx"))
        .map((file) => {
            const slug = file.replace(/\.mdx$/, "")
            const stat = fs.statSync(path.join(dir, file))
            return { slug, lastModified: stat.mtime }
        })
}

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date()
    const entries: Entry[] = []

    for (const route of STATIC_ROUTES) {
        entries.push({
            url: `${SITE.url}${route.path}`,
            lastModified: now,
            changeFrequency: route.changeFrequency,
            priority: route.priority,
        })
    }

    for (const service of SERVICES) {
        entries.push({
            url: `${SITE.url}/services/${service.slug}`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.8,
        })
    }

    for (const tool of TOOLS) {
        if (tool.status !== "live") continue
        entries.push({
            url: `${SITE.url}/tools/${tool.slug}`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.75,
        })
    }

    for (const post of readMdxSlugs("content/blog")) {
        entries.push({
            url: `${SITE.url}/blog/${post.slug}`,
            lastModified: post.lastModified,
            changeFrequency: "monthly",
            priority: 0.7,
        })
    }

    for (const caseStudy of readMdxSlugs("content/work")) {
        entries.push({
            url: `${SITE.url}/work/${caseStudy.slug}`,
            lastModified: caseStudy.lastModified,
            changeFrequency: "monthly",
            priority: 0.75,
        })
    }

    return entries
}
