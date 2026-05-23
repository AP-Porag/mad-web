// app/layout.tsx
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { ThemeProvider } from "next-themes"
import { Toaster } from "sonner"

import { JsonLd } from "@/components/shared/JsonLd"
import { ConsentProvider } from "@/components/consent/ConsentProvider"
import { CookieConsent } from "@/components/consent/CookieConsent"
import { ChatWidget } from "@/components/chat/ChatWidget"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { buildOrganizationJsonLd } from "@/lib/seo"
import { SITE } from "@/lib/site"
import { isConfigured } from "@/lib/env"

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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF7" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0E1A" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "madbrain.dev — Custom software for growing businesses",
    template: "%s · madbrain.dev",
  },
  description:
      "Mad Brain is a focused software studio building custom databases, dashboards, SaaS MVPs, and AI integrations for growing businesses. Senior developers. Direct work. No middlemen.",
  applicationName: "madbrain.dev",
  authors: [{ name: SITE.founder, url: SITE.url }],
  generator: "Next.js",
  keywords: [
    "custom software development",
    "custom database systems",
    "saas mvp development",
    "excel to web app",
    "admin dashboard development",
    "api integration",
    "web scraping",
    "ai integration",
    "laravel react developer",
    "next.js developer agency",
  ],
  referrer: "strict-origin-when-cross-origin",
  alternates: {
    canonical: SITE.url,
  },
  openGraph: {
    type: "website",
    siteName: "madbrain.dev",
    title: "madbrain.dev — Custom software for growing businesses",
    description:
        "Custom databases, dashboards, SaaS MVPs, and AI integrations. Senior developers. Direct work.",
    url: SITE.url,
    locale: "en_US",
    images: [
      {
        url: "/og/oghome.webp",
        width: 1200,
        height: 630,
        alt: "madbrain.dev",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "madbrain.dev — Custom software for growing businesses",
    description:
        "Custom databases, dashboards, SaaS MVPs, and AI integrations. Senior developers. Direct work.",
    images: ["/og/oghome.webp"],
    creator: "@madbraindev",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/appletouchicon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  verification: {
    ...(isConfigured(process.env.GSC_VERIFICATION) && {
      google: process.env.GSC_VERIFICATION,
    }),
    ...(isConfigured(process.env.BING_VERIFICATION) && {
      other: { "msvalidate.01": process.env.BING_VERIFICATION as string },
    }),
  },
  category: "technology",
}

export default function RootLayout({
                                     children,
                                   }: {
  readonly children: React.ReactNode
}) {
  const organizationJsonLd = buildOrganizationJsonLd()

  return (
      <html
          lang="en"
          suppressHydrationWarning
          className={`${inter.variable} ${jetbrainsMono.variable}`}
      >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
        />
        <JsonLd data={organizationJsonLd} id="org-jsonld" />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased"
            suppressHydrationWarning
      >
      <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
      >
        <ConsentProvider>
<a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
          >
          Skip to main content
        </a>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <CookieConsent />
        <ChatWidget />
        <Toaster
            position="bottom-right"
            richColors
            closeButton
            theme="system"
            toastOptions={{
              classNames: {
                toast: "font-sans",
              },
            }}
        />
      </ConsentProvider>
      </ThemeProvider>
      </body>
</html>
)
}
