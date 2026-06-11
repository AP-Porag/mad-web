// components/estimator/Step1Service.tsx
"use client"

import { icons } from "lucide-react"

import { services } from "@/content/services"
import type { ServiceSlug } from "@/lib/estimator"
import { cn } from "@/lib/utils"

type Step1ServiceProps = {
    value: ServiceSlug | null
    onChange: (value: ServiceSlug) => void
}

export function Step1Service({ value, onChange }: Step1ServiceProps): React.JSX.Element {
    return (
        <fieldset>
            <legend className="font-mono text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                What are you building?
            </legend>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {services.map((service) => {
                    const Icon = icons[service.iconName as keyof typeof icons] ?? icons.Box
                    const selected = value === (service.slug as ServiceSlug)
                    return (
                        <button
                            key={service.slug}
                            type="button"
                            onClick={() => onChange(service.slug as ServiceSlug)}
                            aria-pressed={selected}
                            className={cn(
                                "flex items-start gap-3 rounded-lg border p-4 text-left transition-colors",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                                selected
                                    ? "border-accent bg-accent/5"
                                    : "border-border bg-background hover:border-accent/40",
                            )}
                        >
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted/60">
                                <Icon strokeWidth={1.5} className="size-4 text-muted-foreground" aria-hidden />
                            </span>
                            <span>
                                <span className="block font-semibold text-foreground">{service.title}</span>
                                <span className="mt-0.5 block text-sm leading-5 text-muted-foreground">
                                    {service.tagline}
                                </span>
                            </span>
                        </button>
                    )
                })}
            </div>
        </fieldset>
    )
}