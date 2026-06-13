// components/about/TeamGrid.tsx
"use client"

import * as React from "react"
import Image from "next/image"

import { ChevronLeft, ChevronRight } from "lucide-react"

import { getVisibleTeam, type TeamMember } from "@/content/team"
import { cn } from "@/lib/utils"

/**
 * Team carousel — autoplaying, staggered, hover-expanding cards.
 * Founder and co-founder are EXCLUDED here (they have their own sections above).
 *
 * Hover a card: photo goes color, and the member's short bio expands
 * under the name + role.
 */

const AUTOPLAY_INTERVAL_MS = 3500
const RESUME_AFTER_INTERACTION_MS = 8000
const STAGGER_OFFSET = "sm:mt-10"

export function TeamGrid(): React.JSX.Element | null {
    const members = getVisibleTeam().filter((m) => !m.isFounder && !m.isCoFounder)
    const scrollerRef = React.useRef<HTMLDivElement>(null)
    const sectionRef = React.useRef<HTMLElement>(null)
    const resumeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

    const [canPrev, setCanPrev] = React.useState(false)
    const [isPaused, setIsPaused] = React.useState(false)
    const [isInView, setIsInView] = React.useState(false)
    const [reducedMotion, setReducedMotion] = React.useState(false)

    const updateArrows = React.useCallback((): void => {
        const el = scrollerRef.current
        if (!el) return
        setCanPrev(el.scrollLeft > 8)
    }, [])

    React.useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
        setReducedMotion(mq.matches)
        const onChange = (e: MediaQueryListEvent): void => setReducedMotion(e.matches)
        mq.addEventListener("change", onChange)
        return () => mq.removeEventListener("change", onChange)
    }, [])

    React.useEffect(() => {
        const section = sectionRef.current
        if (!section) return
        const observer = new IntersectionObserver(
            ([entry]) => setIsInView(entry.isIntersecting),
            { threshold: 0.3 },
        )
        observer.observe(section)
        return () => observer.disconnect()
    }, [])

    React.useEffect(() => {
        updateArrows()
        const el = scrollerRef.current
        if (!el) return
        el.addEventListener("scroll", updateArrows, { passive: true })
        window.addEventListener("resize", updateArrows)
        return () => {
            el.removeEventListener("scroll", updateArrows)
            window.removeEventListener("resize", updateArrows)
        }
    }, [updateArrows])

    const scrollByCard = React.useCallback((direction: 1 | -1): void => {
        const el = scrollerRef.current
        if (!el) return
        const card = el.querySelector<HTMLElement>("[data-team-card]")
        const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8
        const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 8
        if (direction === 1 && atEnd) {
            el.scrollTo({ left: 0, behavior: "smooth" })
        } else {
            el.scrollBy({ left: direction * step, behavior: "smooth" })
        }
    }, [])

    React.useEffect(() => {
        if (reducedMotion || isPaused || !isInView) return
        const id = setInterval(() => scrollByCard(1), AUTOPLAY_INTERVAL_MS)
        return () => clearInterval(id)
    }, [reducedMotion, isPaused, isInView, scrollByCard])

    const pauseTemporarily = React.useCallback((): void => {
        setIsPaused(true)
        if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current)
        resumeTimerRef.current = setTimeout(
            () => setIsPaused(false),
            RESUME_AFTER_INTERACTION_MS,
        )
    }, [])

    React.useEffect(() => {
        return () => {
            if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current)
        }
    }, [])

    const handleArrow = React.useCallback(
        (direction: 1 | -1): void => {
            pauseTemporarily()
            scrollByCard(direction)
        },
        [pauseTemporarily, scrollByCard],
    )

    if (members.length === 0) return null

    return (
        <section
            ref={sectionRef}
            aria-labelledby="about-team"
            className="overflow-hidden border-b border-border bg-background"
        >
            <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
                <div className="mb-12 sm:mb-14">
                    <h2
                        id="about-team"
                        className="max-w-md font-mono text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                    >
                        Meet the team
                        <br />
                        behind the work
                        <span className="text-accent">.</span>
                    </h2>
                </div>

                <div
                    className="relative"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    onTouchStart={pauseTemporarily}
                    onFocusCapture={() => setIsPaused(true)}
                    onBlurCapture={() => setIsPaused(false)}
                >
                    <div
                        ref={scrollerRef}
                        role="list"
                        aria-label="Team members"
                        aria-live="off"
                        className={cn(
                            "-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 sm:-mx-6 sm:px-6",
                            "pb-2 sm:pb-12",
                            "scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                        )}
                    >
                        {members.map((member, index) => (
                            <TeamCarouselCard
                                key={member.id}
                                member={member}
                                staggered={index % 2 === 1}
                            />
                        ))}
                    </div>

                    <div className="mt-6 flex items-center gap-3 sm:mt-2">
                        <button
                            type="button"
                            onClick={() => handleArrow(-1)}
                            disabled={!canPrev}
                            aria-label="Previous team member"
                            className={cn(
                                "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background",
                                "text-foreground transition-colors hover:border-accent/50 hover:text-accent",
                                "disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-border disabled:hover:text-foreground",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                            )}
                        >
                            <ChevronLeft className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            onClick={() => handleArrow(1)}
                            aria-label="Next team member"
                            className={cn(
                                "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background",
                                "text-foreground transition-colors hover:border-accent/50 hover:text-accent",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                            )}
                        >
                            <ChevronRight className="h-4.5 w-4.5" strokeWidth={1.5} aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

type TeamCarouselCardProps = {
    member: TeamMember
    staggered: boolean
}

function TeamCarouselCard({
    member,
    staggered,
}: TeamCarouselCardProps): React.JSX.Element {
    const displayName = member.visibility.showFullName
        ? member.fullName ?? `${member.firstName} ${member.lastInitial ?? ""}`.trim()
        : `${member.firstName} ${member.lastInitial ?? ""}`.trim()

    const initials = `${member.firstName.charAt(0)}${member.lastInitial?.replace(".", "").charAt(0) ?? ""
        }`.toUpperCase()

    const bio =
        member.visibility.showBio && member.bio
            ? member.bio
            : null

    return (
        <article
            role="listitem"
            data-team-card
            tabIndex={0}
            className={cn(
                "group w-[190px] flex-none snap-start outline-none sm:w-[220px] lg:w-[230px]",
                staggered && STAGGER_OFFSET,
            )}
        >
            {/* Portrait tile */}
            <div
                className={cn(
                    "relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-muted",
                    "transition-shadow duration-300 group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-background",
                )}
            >
                {member.visibility.showImage && member.imageUrl ? (
                    <Image
                        src={member.imageUrl}
                        alt={`Portrait of ${displayName}`}
                        fill
                        sizes="(max-width: 640px) 190px, (max-width: 1024px) 220px, 230px"
                        className={cn(
                            "object-cover grayscale transition-all duration-300 ease-out",
                            "group-hover:scale-[1.03] group-hover:grayscale-0 group-focus-within:grayscale-0",
                        )}
                        draggable={false}
                    />
                ) : (
                    <div
                        aria-hidden="true"
                        className="flex h-full w-full items-center justify-center"
                    >
                        <span className="font-mono text-4xl font-semibold text-accent">
                            {initials}
                        </span>
                    </div>
                )}
            </div>

            {/* Name + role + expanding bio */}
            <div className="mt-3.5">
                <h3 className="font-sans text-sm font-semibold leading-tight text-foreground sm:text-base">
                    {displayName}
                </h3>
                {member.visibility.showRole && member.role && (
                    <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                        {member.role}
                    </p>
                )}

                {/* Bio expands under name + role on hover / focus */}
                {bio && (
                    <div
                        className={cn(
                            "grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out",
                            "group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]",
                        )}
                    >
                        <div className="overflow-hidden">
                            <p
                                className={cn(
                                    "pt-2 text-xs leading-relaxed text-muted-foreground opacity-0",
                                    "transition-opacity delay-100 duration-300",
                                    "group-hover:opacity-100 group-focus-within:opacity-100 group-focus-visible:opacity-100",
                                )}
                            >
                                {bio}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </article>
    )
}