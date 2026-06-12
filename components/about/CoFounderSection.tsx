// components/about/CoFounderSection.tsx
import Image from "next/image"
import Link from "next/link"

import { Github, Linkedin } from "iconoir-react"
import { MapPin } from "lucide-react"

import { getCoFounder } from "@/content/team"
import { cn } from "@/lib/utils"

/**
 * Mirrored counterpart to FounderSection — text on the LEFT (right-aligned),
 * photo on the RIGHT. Text column hugs the photo so the text↔image gap is
 * identical to FounderSection (gap-10 / lg:gap-14).
 * Renders nothing if no co-founder exists in /content/team.ts.
 */
export function CoFounderSection(): React.JSX.Element | null {
    const coFounder = getCoFounder()
    if (!coFounder) return null

    const displayName = coFounder.visibility.showFullName
        ? coFounder.fullName ?? `${coFounder.firstName} ${coFounder.lastInitial ?? ""}`.trim()
        : `${coFounder.firstName} ${coFounder.lastInitial ?? ""}`.trim()

    const initials = `${coFounder.firstName.charAt(0)}${coFounder.lastInitial?.replace(".", "").charAt(0) ?? ""
        }`.toUpperCase()

    return (
        <section
            aria-labelledby="about-cofounder"
            className="border-b border-border bg-card"
        >
            <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
                {/* Mirror of FounderSection's [auto_1fr]: text fills, photo is auto,
            text column right-aligned and pinned against the photo */}
                <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-14">
                    {/* Bio — left column, right-aligned text, hugging the photo */}
                    <div className="order-2 max-w-2xl text-right lg:order-1 lg:justify-self-end">
                        {/* <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                            Co-founder
                        </p> */}
                        <h2
                            id="about-cofounder"
                            className="font-mono text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl"
                        >
                            {displayName}
                        </h2>
                        {coFounder.visibility.showRole && coFounder.role && (
                            <p className="mt-2 font-sans text-base font-medium text-accent">
                                {coFounder.role}
                            </p>
                        )}

                        {coFounder.visibility.showLocation && coFounder.location && (
                            <p className="mt-3 inline-flex items-center justify-end gap-1.5 text-sm text-muted-foreground">
                                <MapPin
                                    className="h-3.5 w-3.5"
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                />
                                {coFounder.location}
                            </p>
                        )}

                        {coFounder.visibility.showBio && coFounder.bio && (
                            <div className="mt-6 space-y-4 text-base text-muted-foreground sm:text-lg">
                                <p>{coFounder.bio}</p>
                            </div>
                        )}

                        {coFounder.visibility.showSocials && coFounder.socials && (
                            <div className="mt-8 flex items-center justify-end gap-3">
                                {coFounder.socials.linkedin && (
                                    <Link
                                        href={coFounder.socials.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${displayName} on LinkedIn`}
                                        className={cn(
                                            "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background",
                                            "text-muted-foreground transition-colors hover:text-foreground",
                                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                                        )}
                                    >
                                        <Linkedin width={18} height={18} strokeWidth={1.5} aria-hidden="true" />
                                    </Link>
                                )}
                                {coFounder.socials.github && (
                                    <Link
                                        href={coFounder.socials.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${displayName} on GitHub`}
                                        className={cn(
                                            "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background",
                                            "text-muted-foreground transition-colors hover:text-foreground",
                                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                                        )}
                                    >
                                        <Github width={18} height={18} strokeWidth={1.5} aria-hidden="true" />
                                    </Link>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Photo — right */}
                    <div className="order-1 shrink-0 lg:order-2">
                        {coFounder.visibility.showImage && coFounder.imageUrl ? (
                            <div className="relative h-48 w-48 overflow-hidden rounded-xl border border-border sm:h-56 sm:w-56 lg:h-64 lg:w-64">
                                {/* Real photo at /public/images/team/[cofounder-id].webp (800x800, WebP) */}
                                <Image
                                    src={coFounder.imageUrl}
                                    alt={`Portrait of ${displayName}, co-founder of Mad Brain`}
                                    fill
                                    sizes="(max-width: 640px) 12rem, (max-width: 1024px) 14rem, 16rem"
                                    className="object-cover"
                                />
                            </div>
                        ) : (
                            <div
                                aria-hidden="true"
                                className="flex h-48 w-48 items-center justify-center rounded-xl border border-border bg-background sm:h-56 sm:w-56 lg:h-64 lg:w-64"
                            >
                                <span className="font-mono text-5xl font-semibold text-accent">
                                    {initials}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}