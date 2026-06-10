// components/layout/Footer.tsx

import Link from "next/link"
import {
    Facebook,
    Github,
    Instagram,
    Linkedin,
    Twitter,
    Youtube,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

import Logo from "@/components/shared/Logo"
import NewsletterForm from "@/components/layout/NewsletterForm"
import { SERVICES } from "@/content/services"
import { SITE, SOCIAL_LINKS } from "@/lib/site"
import { cn } from "@/lib/utils"

type CompanyLink = { label: string; href: string }

const SOCIAL_ICON_MAP: Record<string, LucideIcon> = {
    linkedin: Linkedin,
    twitter: Twitter,
    facebook: Facebook,
    instagram: Instagram,
    youtube: Youtube,
    github: Github,
}

const COMPANY_LINKS: ReadonlyArray<CompanyLink> = [
    { label: "About", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Process", href: "/process" },
    { label: "Blog", href: "/blog" },
    { label: "Products", href: "/tools" },
    { label: "Contact", href: "/contact" },
]

const LEGAL_LINKS: ReadonlyArray<CompanyLink> = [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Cookies", href: "/cookies" },
]

export default function Footer(): React.JSX.Element {
    const popularServices = SERVICES.slice(0, 6)

    return (
        <footer
            className="border-t border-border bg-muted/50"
            aria-labelledby="footer-heading"
        >
            <h2 id="footer-heading" className="sr-only">
                Footer
            </h2>

            <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {/* Column 1: Logo + description + social */}
                    <div className="flex flex-col gap-6 lg:col-span-1">
                        <Link
                            href="/"
                            aria-label={`${SITE.name} home`}
                            className="inline-flex w-fit rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        >
                            <Logo size="md" variant="full" />
                        </Link>
                        <p className="max-w-xs text-sm leading-6 text-muted-foreground">
                            Senior developers building custom software for growing teams. Based in Bangladesh, working worldwide.
                        </p>
                        <ul className="flex flex-wrap items-center gap-1" aria-label="Social media">
                            {SOCIAL_LINKS.map((social) => {
                                const Icon = SOCIAL_ICON_MAP[social.key]
                                if (!Icon) return null
                                return (
                                    <li key={social.key}>
                                        <Link
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${SITE.name} on ${social.label}`}
                                            className={cn(
                                                "inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors",
                                                "hover:bg-background hover:text-foreground",
                                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                                            )}
                                        >
                                            <Icon
                                                aria-hidden="true"
                                                strokeWidth={1.5}
                                                className="h-4 w-4"
                                            />
                                        </Link>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>

                    {/* Column 2: Services */}
                    <FooterColumn title="Services">
                        <FooterLinkList>
                            {popularServices.map((service) => (
                                <FooterLink
                                    key={service.slug}
                                    href={`/services/${service.slug}`}
                                    label={service.title}
                                />
                            ))}
                        </FooterLinkList>
                    </FooterColumn>

                    {/* Column 3: Company */}
                    <FooterColumn title="Company">
                        <FooterLinkList>
                            {COMPANY_LINKS.map((item) => (
                                <FooterLink key={item.href} href={item.href} label={item.label} />
                            ))}
                        </FooterLinkList>
                    </FooterColumn>

                    {/* Column 4: Newsletter */}
                    <FooterColumn title="Stay in touch">
                        <NewsletterForm />
                        <p className="mt-6 text-sm text-muted-foreground">
                            Or email us directly:{" "}
                            <Link
                                href={`mailto:${SITE.contactEmail}`}
                                className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                            >
                                {SITE.contactEmail}
                            </Link>
                        </p>
                    </FooterColumn>
                </div>

                {/* Bottom row */}
                <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
                    <p className="text-xs text-muted-foreground">
                        © 2026 Mad Brain. Built in Bangladesh, shipped worldwide.
                    </p>
                    <nav aria-label="Legal">
                        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
                            {LEGAL_LINKS.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>
        </footer>
    )
}

function FooterColumn({
    title,
    children,
}: {
    title: string
    children: React.ReactNode
}): React.JSX.Element {
    return (
        <div className="flex flex-col gap-4">
            <h3 className="text-xs font-medium uppercase tracking-wider text-foreground">
                {title}
            </h3>
            <div>{children}</div>
        </div>
    )
}

function FooterLinkList({
    children,
}: {
    children: React.ReactNode
}): React.JSX.Element {
    return <ul className="flex flex-col gap-3">{children}</ul>
}

function FooterLink({
    href,
    label,
}: {
    href: string
    label: string
}): React.JSX.Element {
    return (
        <li>
            <Link
                href={href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
                {label}
            </Link>
        </li>
    )
}