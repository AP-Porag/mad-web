// components/home/ProcessTeaser.tsx
import Link from "next/link"
import { ArrowRight } from "lucide-react"

type Step = {
    number: string
    title: string
    description: string
}

const STEPS: Step[] = [
    {
        number: "01",
        title: "Scope",
        description:
            "A short discovery call, then a written estimate within 24 hours. Scope, timeline, and fixed price — no vague promises.",
    },
    {
        number: "02",
        title: "Build",
        description:
            "We design and ship in weekly increments. You see real progress every Friday, and we adjust as your input arrives.",
    },
    {
        number: "03",
        title: "Ship",
        description:
            "Deploy to your domain, hand over code and credentials, train your team. You own everything from day one.",
    },
    {
        number: "04",
        title: "Maintain",
        description:
            "Optional hosting and care retainer. We keep your software fast, secure, and current while you focus on your business.",
    },
]

export function ProcessTeaser(): React.JSX.Element {
    return (
        <section
            aria-labelledby="process-heading"
            className="border-b border-border"
        >
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
                <div className="max-w-2xl">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                        How we work
                    </p>
                    <h2
                        id="process-heading"
                        className="mt-3 font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
                    >
                        Four steps. No surprises.
                    </h2>
                    <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                        Most agencies make this sound complicated. It isn't.
                    </p>
                </div>

                <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                    {STEPS.map((step, index) => (
                        <li
                            key={step.number}
                            className="relative flex flex-col rounded-xl border border-border bg-card p-6"
                        >
                            <div className="flex items-center justify-between">
                                <span className="font-mono text-xs font-medium tracking-wider text-accent">
                                    {step.number}
                                </span>
                                {index < STEPS.length - 1 ? (
                                    <span
                                        aria-hidden="true"
                                        className="hidden font-mono text-xs text-muted-foreground/40 lg:inline"
                                    >
                                        →
                                    </span>
                                ) : null}
                            </div>
                            <h3 className="mt-3 font-mono text-xl font-semibold text-foreground">
                                {step.title}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                {step.description}
                            </p>
                        </li>
                    ))}
                </ol>

                <div className="mt-10 flex justify-center">
                    <Link
                        href="/process"
                        className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                        See full process
                        <ArrowRight
                            className="size-4 transition-transform group-hover:translate-x-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                        />
                    </Link>
                </div>
            </div>
        </section>
    )
}