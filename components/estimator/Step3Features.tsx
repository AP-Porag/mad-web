// components/estimator/Step3Features.tsx
"use client"

import { Check } from "lucide-react"

import type { FeatureId } from "@/lib/estimator"
import { cn } from "@/lib/utils"

type Step3FeaturesProps = {
    value: FeatureId[]
    onChange: (value: FeatureId[]) => void
}

const FEATURES: { id: FeatureId; label: string }[] = [
    { id: "user-accounts", label: "User accounts & login" },
    { id: "payments", label: "Payments / billing" },
    { id: "admin-dashboard", label: "Admin dashboard" },
    { id: "email-notifications", label: "Email notifications" },
    { id: "file-uploads", label: "File uploads" },
    { id: "api-integration", label: "Third-party API integration" },
    { id: "ai-features", label: "AI features" },
    { id: "mobile-app", label: "Mobile app version" },
    { id: "multi-language", label: "Multi-language" },
    { id: "real-time", label: "Real-time updates" },
    { id: "advanced-reporting", label: "Advanced reporting" },
    { id: "custom-design", label: "Custom design" },
]

export function Step3Features({ value, onChange }: Step3FeaturesProps): React.JSX.Element {
    function toggle(id: FeatureId): void {
        onChange(value.includes(id) ? value.filter((f) => f !== id) : [...value, id])
    }

    return (
        <fieldset>
            <legend className="font-mono text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                Which features do you need?
            </legend>
            <p className="mt-2 text-sm text-muted-foreground">Pick only what you actually need. You can change this later.</p>
            <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {FEATURES.map((feature) => {
                    const selected = value.includes(feature.id)
                    return (
                        <button
                            key={feature.id}
                            type="button"
                            onClick={() => toggle(feature.id)}
                            aria-pressed={selected}
                            className={cn(
                                "flex items-center gap-3 rounded-lg border p-3 text-left transition-colors",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                                selected ? "border-accent bg-accent/5" : "border-border bg-background hover:border-accent/40",
                            )}
                        >
                            <span
                                className={cn(
                                    "flex size-5 shrink-0 items-center justify-center rounded border",
                                    selected ? "border-accent bg-accent text-background" : "border-border bg-background",
                                )}
                            >
                                {selected ? <Check strokeWidth={2} className="size-3.5" aria-hidden /> : null}
                            </span>
                            <span className="text-sm font-medium text-foreground">{feature.label}</span>
                        </button>
                    )
                })}
            </div>
        </fieldset>
    )
}