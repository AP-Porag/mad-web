// app/feed.xml/route.ts
import fs from "node:fs/promises"
import path from "node:path"

import { SITE } from "@/lib/site"

type FrontMatter = {
    title?: string
    description?: string
    publishedAt?: string
    updatedAt?: string
    author?: string
    category?: string
}

function parseFrontMatter(raw: string): {
    data: FrontMatter
    body: string
} {
    const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
    if (!match) return { data: {}, body: raw }
    const [, yaml, body] = match
    const data: Record<string, string> = {}
    for (const line of yaml.split("\n")) {
        const sep = line.indexOf(":")
        if (sep === -1) continue
        const key = line.slice(0, sep).trim()
        const value = line
            .slice(sep + 1)
            .trim()
            .replace(/^["']|["']$/g, "")
        if (key) data[key] = value
    }
    return { data: data as FrontMatter, body }
}

function escapeXml(input: string): string {
    return input
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;")
}

export async function GET(): Promise<Response> {
    const dir = path.join(process.cwd(), "content", "blog")
    let files: string[] = []
    try {
        files = (await fs.readdir(dir)).filter((f) => f.endsWith(".mdx"))
    } catch {
        files = []
    }

    const items = await Promise.all(
        files.map(async (file) => {
            const slug = file.replace(/\.mdx$/, "")
            const raw = await fs.readFile(path.join(dir, file), "utf8")
            const { data } = parseFrontMatter(raw)
            return {
                slug,
                title: data.title ?? slug,
                description: data.description ?? "",
                publishedAt: data.publishedAt ?? new Date().toISOString(),
                author: data.author ?? "Mad Brain",
                category: data.category ?? "Insights",
            }
        }),
    )

    items.sort(
        (a, b) =>
            new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    )

    const buildDate = new Date().toUTCString()

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
<channel>
  <title>${escapeXml(SITE.name)} — Insights</title>
  <link>${SITE.url}/blog</link>
  <description>${escapeXml("Practical writing on databases, dashboards, SaaS, and the work of shipping software.")}</description>
  <language>en-us</language>
  <lastBuildDate>${buildDate}</lastBuildDate>
  <atom:link href="${SITE.url}/feed.xml" rel="self" type="application/rss+xml" />
${items
        .map(
            (item) => `  <item>
    <title>${escapeXml(item.title)}</title>
    <link>${SITE.url}/blog/${item.slug}</link>
    <guid isPermaLink="true">${SITE.url}/blog/${item.slug}</guid>
    <description>${escapeXml(item.description)}</description>
    <category>${escapeXml(item.category)}</category>
    <pubDate>${new Date(item.publishedAt).toUTCString()}</pubDate>
    <author>${escapeXml(`${SITE.email} (${item.author})`)}</author>
  </item>`,
        )
        .join("\n")}
</channel>
</rss>`

    return new Response(xml, {
        headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
    })
}
