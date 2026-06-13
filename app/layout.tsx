// /app/layout.tsx
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"

import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics"
import { VercelAnalytics } from "@/components/analytics/VercelAnalytics"
import { ChatWidget } from "@/components/chat/ChatWidget"
import { ConsentProvider } from "@/components/consent/ConsentProvider"
import { CookieConsent } from "@/components/consent/CookieConsent"
import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"
import { ThemeProvider } from "@/components/layout/ThemeProvider"
// import { ThemeProvider } from "next-themes"
import { JsonLd } from "@/components/shared/JsonLd"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { buildOrganizationJsonLd } from "@/lib/seo"
import { SITE } from "@/lib/site"
import { cn } from "@/lib/utils"

import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

const verification: Metadata["verification"] = {}
if (process.env.GSC_VERIFICATION) {
  verification.google = process.env.GSC_VERIFICATION
}
if (process.env.BING_VERIFICATION) {
  verification.other = { "msvalidate.01": process.env.BING_VERIFICATION }
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Mad Brain — Custom software development studio",
    template: "%s — Mad Brain",
  },
  description:
    "Custom databases, dashboards, and SaaS products built by senior developers. A focused studio. 100+ projects across 15+ countries.",
  applicationName: "Mad Brain",
  authors: [{ name: SITE.founder }],
  creator: "Mad Brain",
  publisher: "Mad Brain",
  keywords: [
    "custom software development",
    "SaaS MVP development",
    "custom database",
    "admin dashboard",
    "AI integration",
    "web scraping",
    "API integration",
    "Next.js development studio",
  ],
  openGraph: {
    type: "website",
    siteName: "Mad Brain",
    url: SITE.url,
    title: "Mad Brain — Custom software development studio",
    description:
      "Custom databases, dashboards, and SaaS products built by senior developers. A focused studio. 100+ projects across 15+ countries.",
    images: [
      {
        url: "/og/og-default.webp",
        width: 1200,
        height: 630,
        alt: "Mad Brain",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mad Brain — Custom software development studio",
    description:
      "Custom databases, dashboards, and SaaS products built by senior developers.",
    images: [`${SITE.url}/og/og-home.webp`],
  },
  alternates: {
    canonical: SITE.url,
    types: {
      "application/rss+xml": `${SITE.url}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    other: [
      { rel: "mask-icon", url: "/apple-touch-icon.svg", color: "#FF5500" },
    ],
  },
  manifest: "/site.webmanifest",
  ...(Object.keys(verification).length > 0 ? { verification } : {}),
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF7" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0E1A" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}): React.JSX.Element {
  const organizationJsonLd = buildOrganizationJsonLd()

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(inter.variable, jetbrainsMono.variable)}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-background font-sans text-foreground antialiased">

        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ConsentProvider>
            <TooltipProvider delayDuration={150}>
              <a
                href="#main"
                className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-[60] focus-visible:rounded-md focus-visible:bg-foreground focus-visible:px-3 focus-visible:py-2 focus-visible:text-background"
              >
                Skip to content
              </a>
              <div className="flex min-h-screen flex-col">
                <Header />
                <main id="main" className="flex-1">
                  {children}
                </main>
                <ChatWidget />
                <Footer />
              </div>
              <Toaster
                position="bottom-right"
                richColors
                closeButton
                theme="system"
              />
              <CookieConsent />
              <ChatWidget />
              {/* <GoogleAnalytics />
              <VercelAnalytics /> */}
              <JsonLd id="organization-jsonld" data={organizationJsonLd} />
            </TooltipProvider>
          </ConsentProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
