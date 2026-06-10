// components/layout/ProductsDropdown.tsx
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
import { tools } from "@/content/tools"
import { cn } from "@/lib/utils"

function getIcon(name: string): LucideIcon {
    const map = LucideIcons as unknown as Record<string, LucideIcon>
    return map[name] ?? Box
}

export function ProductsDropdown(): React.ReactElement {
    return (
        <NavigationMenuItem>
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent>
                <div className="w-[min(380px,90vw)] p-4">
                    <ul className="flex flex-col gap-1">
                        {tools.map((tool) => {
                            const Icon = getIcon(tool.iconName)
                            return (
                                <li key={tool.slug}>
                                    <NavigationMenuLink asChild>
                                        <Link
                                            href={`/tools/${tool.slug}`}
                                            className={cn(
                                                "group flex items-start gap-3 rounded-lg p-3",
                                                "hover:bg-muted/50 focus-visible:bg-muted/50",
                                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                                                "transition-colors",
                                            )}
                                        >
                                            <span
                                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted/50 text-muted-foreground group-hover:text-foreground group-focus-visible:text-foreground transition-colors"
                                                aria-hidden="true"
                                            >
                                                <Icon strokeWidth={1.5} className="h-4 w-4" />
                                            </span>
                                            <span className="flex flex-col gap-0.5 min-w-0">
                                                <span className="text-sm font-semibold text-foreground leading-tight">
                                                    {tool.title}
                                                </span>
                                                <span className="text-xs text-muted-foreground leading-snug">
                                                    {tool.tagline}
                                                </span>
                                            </span>
                                        </Link>
                                    </NavigationMenuLink>
                                </li>
                            )
                        })}
                    </ul>
                    <div className="mt-3 pt-3 border-t border-border">
                        <NavigationMenuLink asChild>
                            <Link
                                href="/contact?subject=tool-suggestion"
                                className={cn(
                                    "group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5",
                                    "hover:bg-muted/50 focus-visible:bg-muted/50",
                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                                    "transition-colors",
                                )}
                            >
                                <span className="flex flex-col">
                                    <span className="text-xs font-medium text-foreground">
                                        More tools coming soon
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        Vote for what we should build next.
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