// components/shared/ServiceCard.tsx
import Link from "next/link"
import {
    ArrowRight,
    Bot,
    Cloud,
    Cpu,
    Database,
    FileSpreadsheet,
    Gauge,
    LayoutDashboard,
    type LucideIcon,
    Plug,
    RefreshCcw,
    Rocket,
    Smartphone,
    Sparkles,
    Workflow,
} from "lucide-react"

import type { Service } from "@/content/services"
import { cn } from "@/lib/utils"

type ServiceCardProps = {
    service: Service
    variant?: "default" | "flagship"
}

const ICON_MAP: Record<string, LucideIcon> = {
    Database,
    FileSpreadsheet,
    LayoutDashboard,
    Rocket,
    Plug,
    Workflow,
    Bot,
    Smartphone,
    RefreshCcw,
    Gauge,
    Cpu,
    Cloud,
    Sparkles,
}

function resolveIcon(name: string): LucideIcon {
    return ICON_MAP[name] ?? Sparkles
}

export function ServiceCard({
    service,
    variant = "default",
}: ServiceCardProps): React.JSX.Element {
    const Icon = resolveIcon(service.iconName)
    const isFlagship = variant === "flagship"

    return (
        <Link
            href={`/services/${service.slug}`}
            className={cn(
                "group relative flex h-full flex-col rounded-xl border p-6 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:p-7",
                isFlagship
                    ? "border-foreground bg-foreground text-background hover:bg-foreground/95"
                    : "border-border bg-card text-card-foreground hover:border-foreground/30 hover:bg-card/80",
            )}
            aria-label={`${service.title} — learn more`}
        >
            <span
                className={cn(
                    "inline-flex size-11 items-center justify-center rounded-lg",
                    isFlagship ? "bg-background/10" : "bg-muted/60",
                )}
            >
                <Icon
                    className={cn(
                        "size-5",
                        isFlagship ? "text-background" : "text-muted-foreground",
                    )}
                    strokeWidth={1.5}
                    aria-hidden="true"
                />
            </span>

            <h3
                className={cn(
                    "mt-5 font-mono text-lg font-semibold leading-tight",
                    isFlagship ? "text-background" : "text-foreground",
                )}
            >
                {service.title}
            </h3>

            <p
                className={cn(
                    "mt-2 text-sm leading-relaxed",
                    isFlagship ? "text-background/70" : "text-muted-foreground",
                )}
            >
                {service.tagline}
            </p>

            <span
                className={cn(
                    "mt-6 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors",
                    isFlagship
                        ? "text-background/80 group-hover:text-accent"
                        : "text-muted-foreground group-hover:text-accent",
                )}
            >
                Learn more
                <ArrowRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                />
            </span>
        </Link>
    )
}