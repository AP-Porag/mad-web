// components/layout/Footer.tsx
import Link from "next/link"
// import {
//     Facebook,
//     Github,
//     Instagram,
//     Linkedin,
//     Twitter,
//     Youtube,
// } from "lucide-react"
import { Facebook, Github, Instagram, Linkedin, Twitter, Youtube } from "iconoir-react"

import { SITE } from "@/lib/site"
import Image from "next/image";

/**
 * Minimal footer stub.
 *
 * The full footer (multi-column nav, newsletter signup, full social
 * row, region list, legal links, structured metadata) is delivered by
 * PROMPT 2. This stub renders just enough to keep the layout balanced
 * and ship a valid sitemap-linked footer on day one.
 *
 * Replace this file's body with the full Footer from PROMPT 2.
 */
export function Footer(): React.ReactElement {
    const year = new Date().getFullYear()

    return (
        <footer className="border-t border-border bg-background">
            <div className="container-page py-12">
                <div className="grid gap-10 md:grid-cols-3">
                    <div>
                        <p className="font-mono text-lg font-medium tracking-tight text-foreground">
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
                            {/*madbrain<span className="text-accent">.</span>dev*/}
                        </p>
                        <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                            Custom software for growing businesses. Senior developers.
                            Direct work.
                        </p>
                    </div>
                    <nav
                        aria-label="Footer navigation"
                        className="grid grid-cols-2 gap-6 text-sm md:grid-cols-2"
                    >
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    href="/services"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/work"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Work
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/blog"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Blog
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/tools/project-cost-estimator"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Cost estimator
                                </Link>
                            </li>
                        </ul>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    href="/about"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/process"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Process
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/book"
                                    className="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Book a call
                                </Link>
                            </li>
                        </ul>
                    </nav>
                    <div>
                        <p className="text-overline text-muted-foreground">Follow</p>
                        <ul className="mt-3 flex flex-wrap items-center gap-3">
                            <li>
                                <a

                                    href={SITE.social.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
                                >
                                    <Linkedin
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                        strokeWidth={1.5}
                                    />
                                </a>
                            </li>
                            <li>
                                <a

                                    href={SITE.social.twitter}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Twitter / X"
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
                                >
                                    <Twitter
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                        strokeWidth={1.5}
                                    />
                                </a>
                            </li>
                            <li>
                                <a

                                    href={SITE.social.facebook}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook"
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
                                >
                                    <Facebook
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                        strokeWidth={1.5}
                                    />
                                </a>
                            </li>
                            <li>
                                <a

                                    href={SITE.social.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
                                >
                                    <Instagram
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                        strokeWidth={1.5}
                                    />
                                </a>
                            </li>
                            <li>
                                <a
                                    href={SITE.social.youtube}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="YouTube"
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
                                >
                                    <Youtube
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                        strokeWidth={1.5}
                                    />
                                </a>
                            </li>
                            <li>
                                <a
                                    href={SITE.social.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
                                >
                                    <Github
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                        strokeWidth={1.5}
                                    />
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {year} {SITE.name}. All rights reserved.
                    </p>
                    <ul className="flex flex-wrap items-center gap-4">
                        <li>
                            <Link
                                href="/privacy"
                                className="transition-colors hover:text-foreground"
                            >
                                Privacy
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/terms"
                                className="transition-colors hover:text-foreground"
                            >
                                Terms
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/cookies"
                                className="transition-colors hover:text-foreground"
                            >
                                Cookies
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}
