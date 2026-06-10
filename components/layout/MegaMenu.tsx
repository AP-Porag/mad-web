// components/layout/MegaMenu.tsx
"use client"

import Link from "next/link"
import { ArrowRight, Box } from "lucide-react"
import * as LucideIcons from "lucide-react"
import type { LucideIcon } from "lucide-react"

import {
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { services, type Service } from "@/content/services"
import { cn } from "@/lib/utils"

type ColumnId = "build" | "automate" | "fix"

interface Column {
    id: ColumnId
    title: string
    subtitle: string
}

const COLUMNS: ReadonlyArray<Column> = [
    { id: "build", title: "Build", subtitle: "New software from scratch" },
    { id: "automate", title: "Automate", subtitle: "Workflows that run themselves" },
    { id: "fix", title: "Fix & Maintain", subtitle: "Improve what you have" },
]

function getIcon(name: string): LucideIcon {
    const map = LucideIcons as unknown as Record<string, LucideIcon>
    return map[name] ?? Box
}

interface ServiceLinkProps {
    service: Service
}

function ServiceLink({ service }: ServiceLinkProps): React.ReactElement {
    const Icon = getIcon(service.iconName)

    return (
        <NavigationMenuLink asChild>
            <Link
                href={`/services/${service.slug}`}
                className={cn(
                    "group flex items-start gap-3 rounded-lg p-3 -mx-3",
                    "hover:bg-muted/50 focus-visible:bg-muted/50",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                    "transition-colors",
                )}
            >
                <span
                    className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                        "bg-muted/50 text-muted-foreground",
                        "group-hover:text-foreground group-focus-visible:text-foreground",
                        "transition-colors",
                    )}
                    aria-hidden="true"
                >
                    <Icon strokeWidth={1.5} className="h-4 w-4" />
                </span>
                <span className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-sm font-semibold text-foreground leading-tight">
                        {service.title}
                    </span>
                    <span className="text-xs text-muted-foreground leading-snug line-clamp-2">
                        {service.tagline}
                    </span>
                </span>
            </Link>
        </NavigationMenuLink>
    )
}

export function ServicesMegaMenu(): React.ReactElement {
    return (
        <NavigationMenuItem>
            <NavigationMenuTrigger>Services</NavigationMenuTrigger>
            <NavigationMenuContent>
                <div className="w-[min(960px,90vw)] p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">
                        {COLUMNS.map((column) => {
                            const items = services.filter(
                                (service) => service.megaMenuColumn === column.id,
                            )
                            return (
                                <div key={column.id} className="flex flex-col gap-3">
                                    <div className="flex flex-col gap-0.5">
                                        <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                            {column.title}
                                        </h3>
                                        <p className="text-xs text-muted-foreground/70">
                                            {column.subtitle}
                                        </p>
                                    </div>
                                    <ul className="flex flex-col gap-1">
                                        {items.map((service) => (
                                            <li key={service.id}>
                                                <ServiceLink service={service} />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )
                        })}
                    </div>
                    <div className="mt-6 pt-4 border-t border-border">
                        <NavigationMenuLink asChild>
                            <Link
                                href="/tools/project-cost-estimator"
                                className={cn(
                                    "group flex items-center justify-between gap-3 rounded-lg px-3 py-3",
                                    "hover:bg-muted/50 focus-visible:bg-muted/50",
                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                                    "transition-colors",
                                )}
                            >
                                <span className="text-sm text-foreground">
                                    Not sure what fits?{" "}
                                    <span className="text-muted-foreground">
                                        Try the cost estimator.
                                    </span>
                                </span>
                                <ArrowRight
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                    className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-accent group-hover:translate-x-0.5 transition-all"
                                />
                            </Link>
                        </NavigationMenuLink>
                    </div>
                </div>
            </NavigationMenuContent>
        </NavigationMenuItem>
    )
}