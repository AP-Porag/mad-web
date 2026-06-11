// /components/shared/WorkGrid.tsx
"use client"

import Link from "next/link"
import { useMemo, useState } from "react"

import { ArrowRight } from "lucide-react"

import { CaseStudyCard } from "@/components/shared/CaseStudyCard"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    WORK_CATEGORY_LABELS,
    WORK_CATEGORY_ORDER,
    WORK_CATEGORY_RELATED_SERVICE,
    type WorkCategory,
    type WorkStudySummary,
} from "@/lib/work-taxonomy"
import { cn } from "@/lib/utils"

type TabValue = "all" | WorkCategory

type WorkGridProps = {
    studies: WorkStudySummary[]
    className?: string
}

const TAB_ORDER: TabValue[] = ["all", ...WORK_CATEGORY_ORDER]

function tabLabel(value: TabValue): string {
    if (value === "all") return "All"
    return WORK_CATEGORY_LABELS[value]
}

export function WorkGrid({ studies, className }: WorkGridProps): React.JSX.Element {
    const [active, setActive] = useState<TabValue>("all")

    const filtered = useMemo(() => {
        if (active === "all") return studies
        return studies.filter((s) => s.category === active)
    }, [active, studies])

    const handleChange = (value: string): void => {
        if (TAB_ORDER.includes(value as TabValue)) {
            setActive(value as TabValue)
        }
    }

    return (
        <div className={cn("space-y-10", className)}>
            <Tabs value={active} onValueChange={handleChange} className="w-full">
                <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
                    <TabsList className="inline-flex h-auto w-max gap-1 rounded-lg bg-muted/60 p-1 sm:w-auto">
                        {TAB_ORDER.map((value) => (
                            <TabsTrigger
                                key={value}
                                value={value}
                                className={cn(
                                    "rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors",
                                    "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
                                    "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                                )}
                            >
                                {tabLabel(value)}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </div>
            </Tabs>

            {filtered.length === 0 ? (
                <EmptyState category={active === "all" ? null : active} />
            ) : (
                <ul
                    role="list"
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
                >
                    {filtered.map((study) => (
                        <li key={study.slug}>
                            <CaseStudyCard study={study} />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

type EmptyStateProps = {
    category: WorkCategory | null
}

function EmptyState({ category }: EmptyStateProps): React.JSX.Element {
    if (!category) {
        return (
            <div className="rounded-xl border border-dashed border-border bg-muted/30 p-10 text-center">
                <p className="text-base text-muted-foreground">
                    New case studies are on the way. In the meantime,{" "}
                    <Link
                        href="/services"
                        className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        see what we build
                    </Link>
                    .
                </p>
            </div>
        )
    }

    const related = WORK_CATEGORY_RELATED_SERVICE[category]
    const categoryLabel = WORK_CATEGORY_LABELS[category]

    return (
        <div className="rounded-xl border border-dashed border-border bg-muted/30 p-10 text-center">
            <p className="text-base text-muted-foreground">
                More <span className="font-medium text-foreground">{categoryLabel}</span> case studies
                coming soon.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
                In the meantime, see our{" "}
                <Link
                    href={`/services/${related.slug}`}
                    className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                    {related.label} service
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                .
            </p>
        </div>
    )
}