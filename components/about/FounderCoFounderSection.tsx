// components/about/FounderCoFounderSection.tsx
import Image from "next/image"
import Link from "next/link"

import { Github, Linkedin } from "iconoir-react"
import { MapPin } from "lucide-react"

import type { TeamMember } from "@/content/team"
import { getCoFounder, getFounder } from "@/content/team"
import { cn } from "@/lib/utils"

/**
 * Side-by-side leadership row — founder + co-founder, no card backgrounds,
 * separated by a thin vertical divider. Each leader is a 12-column inner
 * grid: photo occupies 3 columns (top-left), text fills the remaining 9.
 *
 * Stack:  photo → name → role → location → bio → socials
 */
export function FounderCoFounderSection(): React.JSX.Element | null {
    const founder = getFounder()
    const coFounder = getCoFounder()
    if (!founder && !coFounder) return null

    const leaders = [founder, coFounder].filter(Boolean) as TeamMember[]
    const showDivider = leaders.length === 2

    return (
        <section
            aria-labelledby="about-leadership"
            className="border-b border-border bg-background"
        >
            <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
                <div className="mb-12 max-w-2xl sm:mb-14">
                    <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                        Leadership
                    </p>
                    <h2
                        id="about-leadership"
                        className="font-mono text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl"
                    >
                        The people who&apos;ll be on your project.
                    </h2>
                </div>

                <div
                    className={cn(
                        "grid gap-12 md:grid-cols-2 md:gap-0",
                        showDivider && "md:divide-x md:divide-border",
                    )}
                >
                    {leaders.map((member, idx) => (
                        <div
                            key={member.id}
                            className={cn(
                                idx === 0 ? "md:pr-10 lg:pr-14" : "md:pl-10 lg:pl-14",
                            )}
                        >
                            <LeaderBlock
                                member={member}
                                eyebrow={member.isFounder ? "Founder" : "Co-founder"}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

type LeaderBlockProps = {
    member: TeamMember
    eyebrow: "Founder" | "Co-founder"
}

function LeaderBlock({ member, eyebrow }: LeaderBlockProps): React.JSX.Element {
    const displayName = member.visibility.showFullName
        ? member.fullName ?? `${member.firstName} ${member.lastInitial ?? ""}`.trim()
        : `${member.firstName} ${member.lastInitial ?? ""}`.trim()

    const initials = `${member.firstName.charAt(0)}${member.lastInitial?.replace(".", "").charAt(0) ?? ""
        }`.toUpperCase()

    return (
        <article className="grid grid-cols-12 gap-x-5 gap-y-5 sm:gap-x-6">
            {/* Photo — 3 of 12 columns, top-left */}
            <div className="col-span-4 sm:col-span-3">
                <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-muted">
                    {member.visibility.showImage && member.imageUrl ? (
                        <Image
                            src={member.imageUrl}
                            alt={`Portrait of ${displayName}, ${eyebrow.toLowerCase()} of Mad Brain`}
                            fill
                            sizes="(max-width: 640px) 33vw, (max-width: 768px) 25vw, 12vw"
                            className="object-cover"
                            priority={eyebrow === "Founder"}
                        />
                    ) : (
                        <div
                            aria-hidden="true"
                            className="flex h-full w-full items-center justify-center"
                        >
                            <span className="font-mono text-3xl font-semibold text-accent sm:text-4xl">
                                {initials}
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Header column to the right of the photo — eyebrow + name + role */}
            <div className="col-span-8 flex flex-col justify-center sm:col-span-9">
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    {eyebrow}
                </p>
                <h3 className="mt-1.5 font-mono text-xl font-semibold leading-tight tracking-tight text-foreground sm:text-2xl">
                    {displayName}
                </h3>
                {member.visibility.showRole && member.role && (
                    <p className="mt-1.5 font-sans text-sm font-medium text-accent sm:text-base">
                        {member.role}
                    </p>
                )}
                {member.visibility.showLocation && member.location && (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin
                            className="h-3.5 w-3.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                        />
                        {member.location}
                    </p>
                )}
            </div>

            {/* Bio — full width below the photo+header row */}
            {member.visibility.showBio && member.bio && (
                <p className="col-span-12 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {member.bio}
                </p>
            )}

            {/* Socials — full width, bottom of the block */}
            {member.visibility.showSocials && member.socials && (
                <div className="col-span-12 flex items-center gap-2.5">
                    {member.socials.linkedin && (
                        <Link
                            href={member.socials.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${displayName} on LinkedIn`}
                            className={cn(
                                "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background",
                                "text-muted-foreground transition-colors hover:text-foreground",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                            )}
                        >
                            <Linkedin width={18} height={18} strokeWidth={1.5} aria-hidden="true" />
                        </Link>
                    )}
                    {member.socials.github && (
                        <Link
                            href={member.socials.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${displayName} on GitHub`}
                            className={cn(
                                "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background",
                                "text-muted-foreground transition-colors hover:text-foreground",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                            )}
                        >
                            <Github width={18} height={18} strokeWidth={1.5} aria-hidden="true" />
                        </Link>
                    )}
                </div>
            )}
        </article>
    )
}