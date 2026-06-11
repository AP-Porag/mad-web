// components/about/TeamMemberCard.tsx
import Image from "next/image"
import Link from "next/link"

import { Github, Linkedin, Twitter } from "iconoir-react"
import { MapPin } from "lucide-react"

import type { TeamMember } from "@/content/team"
import { cn } from "@/lib/utils"

type TeamMemberCardProps = {
    member: TeamMember
}

export function TeamMemberCard({ member }: TeamMemberCardProps): React.JSX.Element {
    const displayName = member.visibility.showFullName
        ? member.fullName ?? `${member.firstName} ${member.lastInitial ?? ""}`.trim()
        : `${member.firstName} ${member.lastInitial ?? ""}`.trim()

    const initials = `${member.firstName.charAt(0)}${member.lastInitial?.replace(".", "").charAt(0) ?? ""
        }`.toUpperCase()

    return (
        <article
            className={cn(
                "group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card",
                "transition-colors hover:border-accent/40",
            )}
        >
            {/* Avatar block */}
            <div className="relative aspect-square w-full overflow-hidden border-b border-border bg-background">
                {member.visibility.showImage && member.imageUrl ? (
                    <Image
                        src={member.imageUrl}
                        alt={`Portrait of ${displayName}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                    />
                ) : (
                    <div
                        aria-hidden="true"
                        className="flex h-full w-full items-center justify-center bg-muted/40"
                    >
                        <span className="font-mono text-4xl font-semibold text-accent sm:text-5xl">
                            {initials}
                        </span>
                    </div>
                )}
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-mono text-lg font-semibold leading-tight tracking-tight text-foreground">
                    {displayName}
                </h3>

                {member.visibility.showRole && member.role && (
                    <p className="mt-1 font-sans text-sm font-medium text-accent">
                        {member.role}
                    </p>
                )}

                {member.visibility.showLocation && member.location && (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin
                            className="h-3 w-3"
                            strokeWidth={1.5}
                            aria-hidden="true"
                        />
                        {member.location}
                    </p>
                )}

                {member.visibility.showBio && member.bio && (
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                        {member.bio}
                    </p>
                )}

                {member.visibility.showSocials && member.socials && (
                    <div className="mt-auto flex items-center gap-2 pt-6">
                        {member.socials.linkedin && (
                            <Link
                                href={member.socials.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${displayName} on LinkedIn`}
                                className={cn(
                                    "inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background",
                                    "text-muted-foreground transition-colors hover:text-foreground",
                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                                )}
                            >
                                <Linkedin
                                    width={14}
                                    height={14}
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                />
                            </Link>
                        )}
                        {member.socials.github && (
                            <Link
                                href={member.socials.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${displayName} on GitHub`}
                                className={cn(
                                    "inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background",
                                    "text-muted-foreground transition-colors hover:text-foreground",
                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                                )}
                            >
                                <Github
                                    width={14}
                                    height={14}
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                />
                            </Link>
                        )}
                        {member.socials.twitter && (
                            <Link
                                href={member.socials.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${displayName} on X`}
                                className={cn(
                                    "inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background",
                                    "text-muted-foreground transition-colors hover:text-foreground",
                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                                )}
                            >
                                <Twitter
                                    width={14}
                                    height={14}
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                />
                            </Link>
                        )}
                    </div>
                )}
            </div>
        </article>
    )
}