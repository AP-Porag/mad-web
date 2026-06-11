// lib/share.ts
import { isConfigured } from "@/lib/env"

export type SharePlatform =
  | "x"
  | "linkedin"
  | "facebook"
  | "whatsapp"
  | "telegram"
  | "messenger"
  | "email"

const FB_APP_ID = process.env.NEXT_PUBLIC_FB_APP_ID

function withUtm(url: string, platform: SharePlatform): string {
  try {
    const parsed = new URL(url)
    parsed.searchParams.set("utm_source", "share")
    parsed.searchParams.set("utm_medium", platform)
    return parsed.toString()
  } catch {
    return url
  }
}

export function buildShareUrl(
  platform: SharePlatform,
  url: string,
  title: string,
  description?: string,
): string | null {
  const sharedUrl = encodeURIComponent(withUtm(url, platform))
  const encodedTitle = encodeURIComponent(title)

  switch (platform) {
    case "x":
      return `https://twitter.com/intent/tweet?url=${sharedUrl}&text=${encodedTitle}`
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${sharedUrl}`
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${sharedUrl}`
    case "whatsapp":
      return `https://wa.me/?text=${encodedTitle}%20${sharedUrl}`
    case "telegram":
      return `https://t.me/share/url?url=${sharedUrl}&text=${encodedTitle}`
    case "messenger":
      // Messenger requires a Facebook App ID. Hidden entirely when unconfigured.
      if (!isConfigured(FB_APP_ID)) return null
      return `https://www.facebook.com/dialog/send?link=${sharedUrl}&app_id=${FB_APP_ID}&redirect_uri=${sharedUrl}`
    case "email": {
      const body = encodeURIComponent(`${description ?? title}\n\n${withUtm(url, "email")}`)
      return `mailto:?subject=${encodedTitle}&body=${body}`
    }
    default:
      return null
  }
}

export function isMessengerAvailable(): boolean {
  return isConfigured(FB_APP_ID)
}