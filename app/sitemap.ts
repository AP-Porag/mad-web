// app/sitemap.ts
import fs from "node:fs/promises"
import path from "node:path"

import type { MetadataRoute } from "next"

import { services } from "@/content/services"
import { tools } from "@/content/tools"
import { SITE } from "@/lib/site"

type Frequency =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never"

type StaticRoute = {
  path: string
  changeFrequency: Frequency
  priority: number
}

const STATIC_ROUTES: StaticRoute[] = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/work", changeFrequency: "weekly", priority: 0.9 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/tools", changeFrequency: "monthly", priority: 0.7 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/process", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/book", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  { path: "/cookies", changeFrequency: "yearly", priority: 0.3 },
]

async function listMdxSlugs(
  dir: string,
): Promise<{ slug: string; mtime: Date }[]> {
  try {
    const fullDir = path.join(process.cwd(), dir)
    const files = await fs.readdir(fullDir)
    const out: { slug: string; mtime: Date }[] = []
    for (const file of files) {
      if (!file.endsWith(".mdx")) continue
      const stat = await fs.stat(path.join(fullDir, file))
      out.push({ slug: file.replace(/\.mdx$/, ""), mtime: stat.mtime })
    }
    return out
  } catch {
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const entries: MetadataRoute.Sitemap = []

  for (const route of STATIC_ROUTES) {
    entries.push({
      url: `${SITE.url}${route.path === "/" ? "" : route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })
  }

  for (const service of services) {
    entries.push({
      url: `${SITE.url}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  }

  for (const tool of tools) {
    entries.push({
      url: `${SITE.url}/tools/${tool.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  }

  const blogPosts = await listMdxSlugs("content/blog")
  for (const post of blogPosts) {
    entries.push({
      url: `${SITE.url}/blog/${post.slug}`,
      lastModified: post.mtime,
      changeFrequency: "monthly",
      priority: 0.6,
    })
  }

  const caseStudies = await listMdxSlugs("content/work")
  for (const study of caseStudies) {
    entries.push({
      url: `${SITE.url}/work/${study.slug}`,
      lastModified: study.mtime,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  }

  return entries
}