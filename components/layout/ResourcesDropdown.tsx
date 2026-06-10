// components/layout/ResourcesDropdown.tsx
"use client"

import Link from "next/link"
import {
    BookOpen,
    Calculator,
    GitBranch,
    HelpCircle,
    type LucideIcon,
} from "lucide-react"

import {
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"

interface ResourceItem {
    href: string
    title: string
    description: string
    Icon: LucideIcon
}

const ITEMS: ReadonlyArray<ResourceItem> = [
    {
        href: "/blog",
        title: "Blog",
        description: "Tutorials, deep dives, and behind-the-build notes.",
        Icon: BookOpen,
    },
    {
        href: "/process",
        title: "How we work",
        description: "Scoping, building, shipping — step by step.",
        Icon: GitBranch,
    },
    {
        href: "/services#faq",
        title: "FAQ",
        description: "Common questions, answered directly.",
        Icon: HelpCircle,
    },
    {
        href: "/tools/project-cost-estimator",
        title: "Cost estimator",
        description: "Get a scoped estimate in under three minutes.",
        Icon: Calculator,
    },
]

export function ResourcesDropdown(): React.ReactElement {
    return (
        <NavigationMenuItem>
            <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
            <NavigationMenuContent>
                <ul className="flex flex-col gap-1 p-4 w-[min(380px,90vw)]">
                    {ITEMS.map(({ href, title, description, Icon }) => (
                        <li key={href}>
                            <NavigationMenuLink asChild>
                                <Link
                                    href={href}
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
                                            {title}
                                        </span>
                                        <span className="text-xs text-muted-foreground leading-snug">
                                            {description}
                                        </span>
                                    </span>
                                </Link>
                            </NavigationMenuLink>
                        </li>
                    ))}
                </ul>
            </NavigationMenuContent>
        </NavigationMenuItem>
    )
}