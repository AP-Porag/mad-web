// components/about/BeliefsGrid.tsx a file
import { cn } from "@/lib/utils"

type Belief = {
    id: string
    statement: string
    body: string
}

const BELIEFS: ReadonlyArray<Belief> = [
    {
        id: "boring-tech",
        statement: "Boring tech wins.",
        body: "Postgres, Next.js, plain TypeScript — chosen because they age well, not because they trend. New frameworks come and go. Documented stacks survive.",
    },
    {
        id: "ship-weekly",
        statement: "Ship in weeks, not quarters.",
        body: "Most projects we take on go live in 6–12 weeks. A six-month roadmap is usually a sign no one wants to make decisions yet.",
    },
    {
        id: "spreadsheets",
        statement: "Spreadsheets are a symptom.",
        body: "When a business runs on twelve interlinked Excel files, the problem isn&apos;t the spreadsheets. It&apos;s that nobody built the system the work actually needs.",
    },
    {
        id: "docs",
        statement: "Documentation beats meetings.",
        body: "Written briefs, recorded walkthroughs, and decision logs scale across time zones. Calls happen when they help, not as a default.",
    },
    {
        id: "partnerships",
        statement: "Partnerships beat projects.",
        body: "One-off transactions don&apos;t make either side better. We&apos;d rather work with five teams for ten years than fifty teams for one.",
    },
    {
        id: "seniors",
        statement: "Senior engineers, every time.",
        body: "No junior labor handed off behind the scenes. The person on the kickoff call is the person writing your code.",
    },
]

export function BeliefsGrid(): React.JSX.Element {
    return (
        <ul
            role="list"
            className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3"
        >
            {BELIEFS.map((belief, index) => (
                <li
                    key={belief.id}
                    className={cn(
                        "flex flex-col bg-card p-6 sm:p-8",
                        "transition-colors hover:bg-card/60",
                    )}
                >
                    <p
                        aria-hidden="true"
                        className="mb-4 font-mono text-xs font-medium text-accent"
                    >
                        {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-mono text-xl font-semibold leading-tight tracking-tight text-foreground sm:text-2xl">
                        {belief.statement.replace(/&apos;/g, "'")}
                    </h3>
                    <p
                        className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base"
                        dangerouslySetInnerHTML={{ __html: belief.body }}
                    />
                </li>
            ))}
        </ul>
    )
}
