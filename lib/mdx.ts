// /lib/mdx.ts
// Requires: pnpm add gray-matter
// Parses MDX frontmatter + computes reading time for work case studies and blog posts.
// Server-only module. Never import from a client component.
// Client-safe taxonomy (types, labels, category maps) lives in /lib/work-taxonomy.ts.

import "server-only"

import fs from "node:fs"
import path from "node:path"

import matter from "gray-matter"
import readingTime from "reading-time"

import type {
  WorkCategory,
  WorkStudy,
  WorkStudyFrontmatter,
  WorkStudySummary,
} from "@/lib/work-taxonomy"

export type {
  WorkCategory,
  WorkStudy,
  WorkStudyFrontmatter,
  WorkStudySummary,
} from "@/lib/work-taxonomy"

const CONTENT_ROOT = path.join(process.cwd(), "content")
const WORK_DIR = path.join(CONTENT_ROOT, "work")
const BLOG_DIR = path.join(CONTENT_ROOT, "blog")
import { blogCategories, type BlogCategorySlug } from "@/content/categories"

export type BlogCategory = string

export type BlogPostFrontmatter = {
  title: string
  slug: string
  description: string
  category: BlogCategory
  author: string
  publishedAt: string
  updatedAt?: string
  ogImage?: string
  coverImage: string
  tags: string[]
}

export type BlogPost = BlogPostFrontmatter & {
  body: string
  readingTimeMinutes: number
  readingTimeText: string
}

export type BlogPostSummary = Omit<BlogPost, "body">

function readMdxFilesFromDir(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  try {
    return fs
      .readdirSync(dir)
      .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
      .map((file) => path.join(dir, file))
  } catch (error) {
    console.warn(`[mdx] could not read directory ${dir}:`, error)
    return []
  }
}

type ParsedFile<T> = { frontmatter: T; body: string }

function parseFile<T>(filepath: string): ParsedFile<T> | null {
  try {
    const raw = fs.readFileSync(filepath, "utf-8")
    const { data, content } = matter(raw)
    return { frontmatter: data as T, body: content }
  } catch (error) {
    console.warn(`[mdx] failed to parse ${filepath}:`, error)
    return null
  }
}

export function getAllWorkStudies(): WorkStudy[] {
  const files = readMdxFilesFromDir(WORK_DIR)
  const studies: WorkStudy[] = []

  for (const filepath of files) {
    const parsed = parseFile<WorkStudyFrontmatter>(filepath)
    if (!parsed) continue

    const filenameSlug = path.basename(filepath).replace(/\.(mdx|md)$/, "")
    const frontmatter = {
      ...parsed.frontmatter,
      slug: parsed.frontmatter.slug || filenameSlug,
    }
    const stats = readingTime(parsed.body)

    studies.push({
      ...frontmatter,
      body: parsed.body,
      readingTimeMinutes: Math.max(1, Math.round(stats.minutes)),
      readingTimeText: stats.text,
    })
  }

  return studies.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  )
}

export function getAllWorkSummaries(): WorkStudySummary[] {
  return getAllWorkStudies().map(({ body: _body, ...summary }) => ({
    ...summary,
    // নিশ্চিত করুন image ফিল্ডটি সঠিকভাবে ম্যাপ হচ্ছে
    image: summary.image || summary.heroImage || summary.coverImage || '/images/placeholder.jpg'
  }))
}

export function getWorkStudyBySlug(slug: string): WorkStudy | null {
  const studies = getAllWorkStudies()
  return studies.find((s) => s.slug === slug) ?? null
}

export function getRelatedWorkStudies(
  slug: string,
  category: WorkCategory,
  limit = 2,
): WorkStudySummary[] {
  return getAllWorkSummaries()
    .filter((s) => s.slug !== slug && s.category === category)
    .slice(0, limit)
}


export function getAllWorkSlugs(): string[] {
    const studies = getAllWorkStudies()
    return studies.map((study) => study.slug)
}

export function getAllBlogPosts(): BlogPost[] {
  const files = readMdxFilesFromDir(BLOG_DIR)
  const posts: BlogPost[] = []

  for (const filepath of files) {
    const parsed = parseFile<BlogPostFrontmatter>(filepath)
    if (!parsed) continue

    const filenameSlug = path.basename(filepath).replace(/\.(mdx|md)$/, "")
    const frontmatter = {
      ...parsed.frontmatter,
      slug: parsed.frontmatter.slug || filenameSlug,
    }
    const stats = readingTime(parsed.body)

    posts.push({
      ...frontmatter,
      body: parsed.body,
      readingTimeMinutes: Math.max(1, Math.round(stats.minutes)),
      readingTimeText: stats.text,
    })
  }

  return posts.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  )
}

export function getAllBlogSummaries(): BlogPostSummary[] {
  return getAllBlogPosts().map(({ body: _body, ...summary }) => summary)
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const posts = getAllBlogPosts()
  return posts.find((p) => p.slug === slug) ?? null
}

export async function getBlogSlugs(): Promise<string[]> {
  const posts = await getAllBlogPosts()
  return posts.map((p) => p.slug)
}

export async function getRelatedBlogPosts(
    slug: string,
    limit = 3,
) {
  const posts = await getAllBlogPosts()
  const current = posts.find((p) => p.slug === slug)
  return posts
      .filter((p) => p.slug !== slug)
      .sort((a, b) =>
          a.category === current?.category ? -1 : b.category === current?.category ? 1 : 0,
      )
      .slice(0, limit)
}


export async function getCategoriesWithCounts(): Promise<typeof blogCategories> {
  const posts = getAllBlogPosts()
  const counts = new Map<string, number>()

  // Count posts per category
  for (const post of posts) {
    const category = post.category
    counts.set(category, (counts.get(category) || 0) + 1)
  }

  // Return categories with post counts
  return blogCategories.map((category) => ({
    ...category,
    postCount: counts.get(category.slug) || 0,
  }))
}


