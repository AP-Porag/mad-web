// components/shared/CaseStudyCard.tsx
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import type { CaseStudyFrontmatter } from "@/components/home/CaseStudyTeaser"
import { WorkStudyFrontmatter } from "@/lib/work-taxonomy";

type CaseStudyCardProps = {
    study: CaseStudyFrontmatter | WorkStudyFrontmatter
}

export function CaseStudyCard({ study }: CaseStudyCardProps): React.JSX.Element {
    return (
        <Link
            href={`/work/${study.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            aria-label={`${study.title} — read case study`}
        >
            <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                {/* NOTE: Source case study screenshots to /public/images/work/<slug>.webp before launch. */}
                <Image
                    src={study.image}
                    alt={`${study.title} — project screenshot`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
            </div>

            <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
                    {study.category}
                </p>
                <h3 className="mt-3 font-mono text-lg font-semibold leading-tight text-foreground">
                    {study.title}
                </h3>
                {study.outcome ? (
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {study.outcome}
                    </p>
                ) : null}
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground transition-colors group-hover:text-accent">
                    Read story
                    <ArrowRight
                        className="size-3.5 transition-transform group-hover:translate-x-0.5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                    />
                </span>
            </div>
        </Link>
    )
}
