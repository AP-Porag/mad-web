// /components/shared/AuthorBio.tsx
import Image from "next/image"
import Link from "next/link"
import { Mail } from "lucide-react"
import {Github, Linkedin, Twitter } from "iconoir-react"

import { cn } from "@/lib/utils"
import type { TeamMember } from "@/content/team"

type AuthorBioProps = {
    author: TeamMember
    email?: string
    variant?: "inline" | "card"
    className?: string
}

function buildInitials(member: TeamMember): string {
    const first = member.firstName?.[0] ?? "M"
    const last = member.lastInitial?.[0] ?? member.fullName?.split(" ")[1]?.[0] ?? "B"
    return `${first}${last}`.toUpperCase()
}

function displayName(member: TeamMember): string {
    if (member.visibility.showFullName && member.fullName) return member.fullName
    return `${member.firstName}${member.lastInitial ? ` ${member.lastInitial}` : ""}`
}

export function AuthorBio({
    author,
    email,
    variant = "card",
    className,
}: AuthorBioProps) {
    const name = displayName(author)
    const showSocials = author.visibility.showSocials && author.socials
    const showImage = author.visibility.showImage && author.imageUrl

    return (
        <aside
            className={cn(
                variant === "card"
                    ? "flex flex-col gap-4 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-start sm:gap-5 md:p-6"
                    : "flex items-center gap-3",
                className
            )}
            aria-label={`About ${name}`}
        >
            <div className="shrink-0">
                {showImage ? (
                    <div
                        className={cn(
                            "relative overflow-hidden rounded-full border border-border bg-muted",
                            variant === "card" ? "h-16 w-16 sm:h-20 sm:w-20" : "h-10 w-10"
                        )}
                    >
                        <Image
                            src={author.imageUrl!}
                            alt={name}
                            fill
                            sizes="80px"
                            className="object-cover"
                        />
                    </div>
                ) : (
                    <div
                        className={cn(
                            "flex items-center justify-center rounded-full bg-muted font-mono text-base font-semibold text-foreground",
                            variant === "card" ? "h-16 w-16 sm:h-20 sm:w-20 text-lg" : "h-10 w-10 text-sm"
                        )}
                        aria-hidden="true"
                    >
                        {buildInitials(author)}
                    </div>
                )}
            </div>

            <div className="flex-1">
                <div className="flex flex-col gap-1">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                        {variant === "card" ? "Written by" : "By"}
                    </p>
                    <p className="text-base font-semibold text-foreground md:text-lg">
                        {name}
                    </p>
                    {author.visibility.showRole && (
                        <p className="text-sm text-muted-foreground">{author.role}</p>
                    )}
                </div>

                {variant === "card" && author.visibility.showBio && author.bio && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                        {author.bio}
                    </p>
                )}

                {variant === "card" && showSocials && (
                    <div className="mt-4 flex items-center gap-3">
                        {author.socials?.linkedin && (
                            <Link
                                href={author.socials.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${name} on LinkedIn`}
                                className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
                            >
                                <Linkedin width={18} height={18} strokeWidth={1.5} />
                            </Link>
                        )}
                        {author.socials?.twitter && (
                            <Link
                                href={author.socials.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${name} on X`}
                                className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
                            >
                                <Twitter width={18} height={18} strokeWidth={1.5} />
                            </Link>
                        )}
                        {author.socials?.github && (
                            <Link
                                href={author.socials.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${name} on GitHub`}
                                className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
                            >
                                <Github width={18} height={18} strokeWidth={1.5} />
                            </Link>
                        )}
                        {email && (
                            <Link
                                href={`mailto:${email}`}
                                aria-label={`Email ${name}`}
                                className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
                            >
                                <Mail size={18} strokeWidth={1.5} />
                            </Link>
                        )}
                    </div>
                )}
            </div>
        </aside>
    )
}
