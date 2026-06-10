// lib/utils.ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

export function formatDate(input: string | Date): string {
  const date = typeof input === "string" ? new Date(input) : input
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date)
}

export function formatDateShort(input: string | Date): string {
  const date = typeof input === "string" ? new Date(input) : input
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date)
}

export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function truncate(input: string, max: number): string {
  if (input.length <= max) return input
  return `${input.slice(0, max).trimEnd()}…`
}

export function slugify(input: string): string {
  return input
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
}

export function absoluteUrl(path?: string): string {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://madbrain.dev"
  const trimmed = base.replace(/\/$/, "")
  if (!path) return trimmed
  const suffix = path.startsWith("/") ? path : `/${path}`
  return `${trimmed}${suffix}`
}
