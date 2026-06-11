// components/about/TeamGrid.tsx
import { getVisibleTeam } from "@/content/team"

import { TeamMemberCard } from "./TeamMemberCard"

/**
 * Conditional team grid.
 * - Renders nothing if total visible members < 2 (i.e. just the founder, or empty).
 * - When rendering, excludes the founder (already shown in FounderSection).
 *
 * Future migration to MongoDB:
 *   replace getVisibleTeam() body with:
 *     return await getTeamCollection().find({ status: "active" }).toArray()
 */
export function TeamGrid(): React.JSX.Element | null {
    const allMembers = getVisibleTeam()
    if (allMembers.length < 2) return null

    const teammates = allMembers.filter((m) => !m.isFounder)
    if (teammates.length === 0) return null

    return (
        <section
            aria-labelledby="about-team"
            className="border-b border-border bg-background"
        >
            <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
                <div className="mb-12 max-w-2xl">
                    <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                        The team
                    </p>
                    <h2
                        id="about-team"
                        className="font-mono text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl"
                    >
                        Senior engineers across the stack.
                    </h2>
                    <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                        Specialists in databases, distributed systems, and modern web. Every project gets the right people, not the available ones.
                    </p>
                </div>
                <ul
                    role="list"
                    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {teammates.map((member) => (
                        <li key={member.id}>
                            <TeamMemberCard member={member} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}