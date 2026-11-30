// components/home/FinalCTA.tsx
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"

export function FinalCTA(): React.JSX.Element {
    return (
        <section
            aria-labelledby="final-cta-heading"
            className="bg-foreground text-background"
        >
            <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                        Start your project
                    </p>
                    <h2
                        id="final-cta-heading"
                        className="mt-3 font-mono text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
                    >
                        Have a project in mind?
                    </h2>
                    <p className="mt-5 text-base text-background/70 sm:text-lg sm:leading-relaxed">
                        Tell us what you're trying to build. We'll send a scoped estimate
                        within 24 hours.
                    </p>

                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                        <Button
                            asChild
                            size="lg"
                            className="bg-background text-foreground hover:bg-background/90 focus-visible:ring-accent focus-visible:ring-offset-foreground"
                        >
                            <Link href="/tools/project-cost-estimator">
                                Get an estimate
                                <ArrowRight
                                    className="ml-1 size-4"
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                />
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background focus-visible:ring-accent focus-visible:ring-offset-foreground"
                        >
                            <Link href="/book">Or book a 30-min call</Link>
                        </Button>
                    </div>

                    <p className="mt-6 text-xs text-background/60">
                        No sales pitch. No CRM autoresponders.
                    </p>
                </div>
            </div>
        </section>
    )
}