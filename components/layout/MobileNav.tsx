// components/layout/MobileNav.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Box, Menu } from "lucide-react"
import * as LucideIcons from "lucide-react"
import type { LucideIcon } from "lucide-react"

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { Logo } from "@/components/shared/Logo"
import { ThemeToggle } from "@/components/layout/ThemeToggle"
import { services } from "@/content/services"
import { tools } from "@/content/tools"
import { cn } from "@/lib/utils"

type ColumnId = "build" | "automate" | "fix"

interface MegaColumn {
    id: ColumnId
    title: string
}

const MEGA_COLUMNS: ReadonlyArray<MegaColumn> = [
    { id: "build", title: "Build" },
    { id: "automate", title: "Automate" },
    { id: "fix", title: "Fix & Maintain" },
]

const WORK_LINKS: ReadonlyArray<{ href: string; title: string }> = [
    { href: "/work", title: "All case studies" },
    { href: "/work?filter=industry", title: "By industry" },
    { href: "/work?filter=service", title: "By service type" },
]

const RESOURCE_LINKS: ReadonlyArray<{ href: string; title: string }> = [
    { href: "/blog", title: "Blog" },
    { href: "/process", title: "How we work" },
    { href: "/services#faq", title: "FAQ" },
    { href: "/tools/project-cost-estimator", title: "Cost estimator" },
]

const DIRECT_LINKS: ReadonlyArray<{ href: string; title: string }> = [
    { href: "/about", title: "About" },
    { href: "/contact", title: "Contact" },
]

function getIcon(name: string): LucideIcon {
    const map = LucideIcons as unknown as Record<string, LucideIcon>
    return map[name] ?? Box
}

export function MobileNav(): React.ReactElement {
    const [open, setOpen] = useState<boolean>(false)

    const close = (): void => setOpen(false)

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 lg:hidden text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    aria-label="Open menu"
                >
                    <Menu strokeWidth={1.5} className="h-5 w-5" />
                </Button>
            </SheetTrigger>

            <SheetContent
                side="right"
                className="w-full max-w-sm p-0 flex flex-col bg-background"
            >
                <SheetHeader className="px-4 h-16 flex-row items-center border-b border-border space-y-0">
                    <SheetTitle asChild>
                        <Link
                            href="/"
                            onClick={close}
                            aria-label="madbrain.dev — Home"
                            className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                        >
                            <Logo variant="full" size="sm" />
                        </Link>
                    </SheetTitle>
                </SheetHeader>

                <nav
                    className="flex-1 overflow-y-auto px-4 py-2"
                    aria-label="Mobile navigation"
                >
                    <Accordion type="multiple" className="w-full">
                        <AccordionItem value="services" className="border-border">
                            <AccordionTrigger className="text-base font-medium hover:no-underline">
                                Services
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="flex flex-col gap-5 pt-1 pb-2">
                                    {MEGA_COLUMNS.map((column) => {
                                        const items = services.filter(
                                            (service) => service.megaMenuColumn === column.id,
                                        )
                                        return (
                                            <div key={column.id} className="flex flex-col gap-2">
                                                <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                                    {column.title}
                                                </h4>
                                                <ul className="flex flex-col">
                                                    {items.map((service) => {
                                                        const Icon = getIcon(service.iconName)
                                                        return (
                                                            <li key={service.id}>
                                                                <Link
                                                                    href={`/services/${service.slug}`}
                                                                    onClick={close}
                                                                    className={cn(
                                                                        "group flex items-center gap-3 rounded-lg px-2 py-2.5 -mx-2",
                                                                        "hover:bg-muted/50",
                                                                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                                                                    )}
                                                                >
                                                                    <span
                                                                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted/50 text-muted-foreground group-hover:text-foreground transition-colors"
                                                                        aria-hidden="true"
                                                                    >
                                                                        <Icon
                                                                            strokeWidth={1.5}
                                                                            className="h-4 w-4"
                                                                        />
                                                                    </span>
                                                                    <span className="text-sm text-foreground">
                                                                        {service.title}
                                                                    </span>
                                                                </Link>
                                                            </li>
                                                        )
                                                    })}
                                                </ul>
                                            </div>
                                        )
                                    })}
                                    <Link
                                        href="/tools/project-cost-estimator"
                                        onClick={close}
                                        className="group mt-1 flex items-center justify-between rounded-lg px-2 py-2.5 -mx-2 text-sm hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                                    >
                                        <span>
                                            <span className="text-foreground">Not sure what fits?</span>{" "}
                                            <span className="text-muted-foreground">
                                                Try the cost estimator.
                                            </span>
                                        </span>
                                        <ArrowRight
                                            strokeWidth={1.5}
                                            aria-hidden="true"
                                            className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-accent"
                                        />
                                    </Link>
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="work" className="border-border">
                            <AccordionTrigger className="text-base font-medium hover:no-underline">
                                Work
                            </AccordionTrigger>
                            <AccordionContent>
                                <ul className="flex flex-col pt-1 pb-2">
                                    {WORK_LINKS.map(({ href, title }) => (
                                        <li key={href}>
                                            <Link
                                                href={href}
                                                onClick={close}
                                                className="block rounded-lg px-2 py-2.5 -mx-2 text-sm text-foreground hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                                            >
                                                {title}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="products" className="border-border">
                            <AccordionTrigger className="text-base font-medium hover:no-underline">
                                Products
                            </AccordionTrigger>
                            <AccordionContent>
                                <ul className="flex flex-col pt-1 pb-2">
                                    {tools.map((tool) => {
                                        const Icon = getIcon(tool.iconName)
                                        return (
                                            <li key={tool.slug}>
                                                <Link
                                                    href={`/tools/${tool.slug}`}
                                                    onClick={close}
                                                    className="group flex items-center gap-3 rounded-lg px-2 py-2.5 -mx-2 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                                                >
                                                    <span
                                                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted/50 text-muted-foreground group-hover:text-foreground transition-colors"
                                                        aria-hidden="true"
                                                    >
                                                        <Icon strokeWidth={1.5} className="h-4 w-4" />
                                                    </span>
                                                    <span className="text-sm text-foreground">
                                                        {tool.title}
                                                    </span>
                                                </Link>
                                            </li>
                                        )
                                    })}
                                    <li>
                                        <Link
                                            href="/contact?subject=tool-suggestion"
                                            onClick={close}
                                            className="block rounded-lg px-2 py-2.5 -mx-2 text-xs text-muted-foreground hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                                        >
                                            More tools coming soon — vote on what's next →
                                        </Link>
                                    </li>
                                </ul>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="resources" className="border-border">
                            <AccordionTrigger className="text-base font-medium hover:no-underline">
                                Resources
                            </AccordionTrigger>
                            <AccordionContent>
                                <ul className="flex flex-col pt-1 pb-2">
                                    {RESOURCE_LINKS.map(({ href, title }) => (
                                        <li key={href}>
                                            <Link
                                                href={href}
                                                onClick={close}
                                                className="block rounded-lg px-2 py-2.5 -mx-2 text-sm text-foreground hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                                            >
                                                {title}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>

                    <ul className="mt-1 border-t border-border">
                        {DIRECT_LINKS.map(({ href, title }) => (
                            <li key={href} className="border-b border-border">
                                <Link
                                    href={href}
                                    onClick={close}
                                    className="flex w-full items-center py-4 text-base font-medium text-foreground hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-md"
                                >
                                    {title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="border-t border-border p-4 flex items-center gap-3">
                    <ThemeToggle />
                    <Button asChild size="default" className="flex-1 rounded-lg">
                        <Link href="/book" onClick={close}>
                            Book a call
                        </Link>
                    </Button>
                </div>
            </SheetContent>
        </Sheet>
    )
}