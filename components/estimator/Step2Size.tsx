// components/estimator/Step2Size.tsx
"use client"

import type { ProjectSize } from "@/lib/estimator"
import { cn } from "@/lib/utils"

type Step2SizeProps = {
    value: ProjectSize | null
    onChange: (value: ProjectSize) => void
}

const OPTIONS: { id: ProjectSize; title: string; description: string }[] = [
    { id: "focused", title: "Focused", description: "One main flow. A single tool that does one job well." },
    { id: "medium", title: "Medium", description: "Multi-feature. Several connected screens and workflows." },
    { id: "large", title: "Large", description: "Multi-system. Many parts working together as a platform." },
]

export function Step2Size({ value, onChange }: Step2SizeProps): React.JSX.Element {
    return (
        <fieldset>
            <legend className="font-mono text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                What size is it?
            </legend>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {OPTIONS.map((option) => {
                    const selected = value === option.id
                    return (
                        <button
                            key={option.id}
                            type="button"
                            onClick={() => onChange(option.id)}
                            aria-pressed={selected}
                            className={cn(
                                "flex h-full flex-col rounded-lg border p-4 text-left transition-colors",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                                selected ? "border-accent bg-accent/5" : "border-border bg-background hover:border-accent/40",
                            )}
                        >
                            <span className="font-semibold text-foreground">{option.title}</span>
                            <span className="mt-1 text-sm leading-5 text-muted-foreground">{option.description}</span>
                        </button>
                    )
                })}
            </div>
        </fieldset>
    )
}