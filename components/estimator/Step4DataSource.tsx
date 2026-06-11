// components/estimator/Step4DataSource.tsx
"use client"

import type { DataSource } from "@/lib/estimator"
import { cn } from "@/lib/utils"

type Step4DataSourceProps = {
    value: DataSource | null
    onChange: (value: DataSource) => void
}

const OPTIONS: { id: DataSource; title: string; description: string }[] = [
    { id: "fresh", title: "Fresh start", description: "No existing data. We build clean from day one." },
    { id: "migrating", title: "Migrating", description: "Moving from spreadsheets or another system." },
    { id: "connecting", title: "Connecting", description: "Plugging into software you already use." },
]

export function Step4DataSource({ value, onChange }: Step4DataSourceProps): React.JSX.Element {
    return (
        <fieldset>
            <legend className="font-mono text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                Where does your data come from?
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