// components/layout/Header.tsx
import Link from "next/link"
import Image from "next/image"

/**
 * Minimal header stub.
 *
 * The full mega-menu Header (Services mega menu + Work / Products /
 * Resources dropdowns + theme toggle + Book a call CTA + mobile sheet)
 * is delivered by PROMPT 1. This stub is just enough markup for
 * day-one deploys to render correctly, ship sitemap/robots/feed, and
 * pass Lighthouse without a missing-header layout shift.
 *
 * Replace this file's body with the full Header from PROMPT 1.
 */
export function Header(): React.ReactElement {
    return (
        <header className="sticky top-0 z-30 w-full border-b border-border bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/80">
            <div className="container-page flex h-16 items-center justify-between">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-lg p-1 -ml-1 focus-visible:ring-2 focus-visible:ring-accent"
                    aria-label="madbrain.dev home"
                >
                    <Image
                        src="/madbrain-logo-horizontal-light.svg"
                        alt="madbrain.dev"
                        width={140}
                        height={28}
                        priority
                        className="h-7 w-auto dark:hidden"
                    />
                    <Image
                        src="/madbrain-logo-horizontal-dark.svg"
                        alt="madbrain.dev"
                        width={140}
                        height={28}
                        priority
                        className="hidden h-7 w-auto dark:block"
                    />
                </Link>
                <nav
                    aria-label="Primary"
                    className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex"
                >
                    <Link
                        href="/services"
                        className="transition-colors hover:text-foreground"
                    >
                        Services
                    </Link>
                    <Link
                        href="/work"
                        className="transition-colors hover:text-foreground"
                    >
                        Work
                    </Link>
                    <Link
                        href="/blog"
                        className="transition-colors hover:text-foreground"
                    >
                        Blog
                    </Link>
                    <Link
                        href="/about"
                        className="transition-colors hover:text-foreground"
                    >
                        About
                    </Link>
                    <Link
                        href="/contact"
                        className="transition-colors hover:text-foreground"
                    >
                        Contact
                    </Link>
                </nav>
                <Link
                    href="/book"
                    className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                    Book a call
                </Link>
            </div>
        </header>
    )
}
