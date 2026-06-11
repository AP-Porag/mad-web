// components/tools/ToolRelatedLinks.tsx
import Link from "next/link"
import { ArrowUpRight, BookOpen, FolderGit2, Wrench } from "lucide-react"

import { getServiceBySlug } from "@/content/services"
import { cn } from "@/lib/utils"

type RelatedLink = {
    href: string
    title: string
    description: string
    kind: "service" | "blog" | "case-study"
}

type ToolRelatedLinksProps = {
    relatedServices: string[]
    relatedBlogs: string[]
    relatedCaseStudies: string[]
}

const KIND_ICON = {
    service: Wrench,
    blog: BookOpen,
    "case-study": FolderGit2,
} as const

const KIND_LABEL = {
    service: "Service",
    blog: "Read",
    "case-study": "Case study",
} as const

function humanize(slug: string): string {
    return slug
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ")
}

export function ToolRelatedLinks({
    relatedServices,
    relatedBlogs,
    relatedCaseStudies,
}: ToolRelatedLinksProps): React.JSX.Element {
    const links: RelatedLink[] = []

    for (const slug of relatedServices.slice(0, 3)) {
        const service = getServiceBySlug(slug)
        links.push({
            href: `/services/${slug}`,
            title: service ? service.title : humanize(slug),
            description: service?.tagline ?? "See how we build it and what you get.",
            kind: "service",
        })
    }

    for (const slug of relatedBlogs.slice(0, 3)) {
        links.push({
            href: `/blog/${slug}`,
            title: humanize(slug),
            description: "A deeper read on the topic behind this tool.",
            kind: "blog",
        })
    }

    for (const slug of relatedCaseStudies.slice(0, 1)) {
        links.push({
            href: `/work/${slug}`,
            title: humanize(slug),
            description: "A real project we shipped, start to finish.",
            kind: "case-study",
        })
    }

    if (links.length === 0) return <></>

    return (
        <section aria-labelledby="related-heading" className="border-t border-border pt-10">
            <h2 id="related-heading" className="font-mono text-xl font-semibold tracking-tight text-foreground">
                Keep exploring
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {links.map((link) => {
                    const Icon = KIND_ICON[link.kind]
                    return (
                        <Link
                            key={`${link.kind}-${link.href}`}
                            href={link.href}
                            className={cn(
                                "group flex flex-col rounded-xl border border-border bg-background p-5 transition-colors",
                                "hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                            )}
                        >
                            <div className="flex items-center gap-2">
                                <Icon strokeWidth={1.5} className="size-4 text-muted-foreground" aria-hidden />
                                <span className="text-xs uppercase tracking-wider text-muted-foreground">
                                    {KIND_LABEL[link.kind]}
                                </span>
                                <ArrowUpRight
                                    strokeWidth={1.5}
                                    className="ml-auto size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                                    aria-hidden
                                />
                            </div>
                            <span className="mt-3 font-semibold text-foreground">{link.title}</span>
                            <span className="mt-1 text-sm leading-6 text-muted-foreground">{link.description}</span>
                        </Link>
                    )
                })}
            </div>
        </section>
    )
}