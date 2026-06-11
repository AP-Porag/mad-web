// components/about/FounderSection.tsx
import Image from "next/image"
import Link from "next/link"

import { Github, Linkedin } from "iconoir-react"
import { MapPin } from "lucide-react"

import { getFounder } from "@/content/team"
import { cn } from "@/lib/utils"

export function FounderSection(): React.JSX.Element | null {
    const founder = getFounder()
    if (!founder) return null

    const displayName = founder.visibility.showFullName
        ? founder.fullName ?? `${founder.firstName} ${founder.lastInitial ?? ""}`.trim()
        : `${founder.firstName} ${founder.lastInitial ?? ""}`.trim()

    const initials = `${founder.firstName.charAt(0)}${founder.lastInitial?.replace(".", "").charAt(0) ?? ""
        }`.toUpperCase()

    return (
        <section
            aria-labelledby="about-founder"
            className="border-b border-border bg-card"
        >
            <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
                <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    Led by
                </p>
                <h2
                    id="about-founder"
                    className="font-mono text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl"
                >
                    The person who&apos;ll actually be on your project.
                </h2>

                <div className="mt-12 grid gap-10 lg:grid-cols-[auto_1fr] lg:items-start lg:gap-14">
                    {/* Photo or initials */}
                    <div className="shrink-0">
                        {founder.visibility.showImage && founder.imageUrl ? (
                            <div className="relative h-48 w-48 overflow-hidden rounded-xl border border-border sm:h-56 sm:w-56 lg:h-64 lg:w-64">
                                {/* Replace with real photo at /public/images/team/founder.webp (800x800, WebP) */}
                                <Image
                                    src={founder.imageUrl}
                                    alt={`Portrait of ${displayName}, founder of Mad Brain`}
                                    fill
                                    sizes="(max-width: 640px) 12rem, (max-width: 1024px) 14rem, 16rem"
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        ) : (
                            <div
                                aria-hidden="true"
                                className={cn(
                                    "flex h-48 w-48 items-center justify-center rounded-xl border border-border bg-background sm:h-56 sm:w-56 lg:h-64 lg:w-64",
                                )}
                            >
                                <span className="font-mono text-5xl font-semibold text-accent">
                                    {initials}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Bio */}
                    <div className="max-w-2xl">
                        <h3 className="font-mono text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                            {displayName}
                        </h3>
                        {founder.visibility.showRole && (
                            <p className="mt-2 font-sans text-base font-medium text-accent">
                                {founder.role}
                            </p>
                        )}

                        {founder.visibility.showLocation && founder.location && (
                            <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                                <MapPin
                                    className="h-3.5 w-3.5"
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                />
                                {founder.location}
                            </p>
                        )}

                        <div className="mt-6 space-y-4 text-base text-muted-foreground sm:text-lg">
                            <p>
                                Twelve-plus years building software for clients across 15+ countries. 100+ shipped projects covering custom databases, admin dashboards, SaaS products, web scraping pipelines, and AI workflows.
                            </p>
                            <p>
                                Started writing code for global clients in the early 2010s. Spent a decade learning what breaks in production, what holds up over years, and what clients actually need versus what they ask for.
                            </p>
                            {founder.visibility.showBio && founder.bio && (
                                <p>{founder.bio}</p>
                            )}
                            <p>
                                Built Mad Brain to focus on the work that compounds: long partnerships with serious teams, software that doesn&apos;t need to be rebuilt every eighteen months, and engineering decisions made by people who&apos;ve seen the consequences before.
                            </p>
                            <p>
                                On every Mad Brain project, {founder.firstName} is in the code — not just on the kickoff call.
                            </p>
                        </div>

                        {/* Socials — LinkedIn primary, GitHub optional, nothing else */}
                        {founder.visibility.showSocials && founder.socials && (
                            <div className="mt-8 flex items-center gap-3">
                                {founder.socials.linkedin && (
                                    <Link
                                        href={founder.socials.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${displayName} on LinkedIn`}
                                        className={cn(
                                            "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background",
                                            "text-muted-foreground transition-colors hover:text-foreground",
                                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                                        )}
                                    >
                                        <Linkedin
                                            width={18}
                                            height={18}
                                            strokeWidth={1.5}
                                            aria-hidden="true"
                                        />
                                    </Link>
                                )}
                                {founder.socials.github && (
                                    <Link
                                        href={founder.socials.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${displayName} on GitHub`}
                                        className={cn(
                                            "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background",
                                            "text-muted-foreground transition-colors hover:text-foreground",
                                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                                        )}
                                    >
                                        <Github
                                            width={18}
                                            height={18}
                                            strokeWidth={1.5}
                                            aria-hidden="true"
                                        />
                                    </Link>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}