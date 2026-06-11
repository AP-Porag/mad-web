// /components/shared/BlogCard.tsx
import Image from "next/image"
import Link from "next/link"
import { format } from "date-fns"

import { ReadingTime } from "@/components/shared/ReadingTime"
import { cn } from "@/lib/utils"

type BlogCardProps = {
    href: string
    title: string
    description: string
    categoryLabel: string
    coverImage: string
    publishedAt: string
    readingMinutes: number
    className?: string
    priority?: boolean
}

export function BlogCard({
    href,
    title,
    description,
    categoryLabel,
    coverImage,
    publishedAt,
    readingMinutes,
    className,
    priority = false,
}: BlogCardProps) {
    const formatted = format(new Date(publishedAt), "MMM d, yyyy")

    return (
        <article
            className={cn(
                "group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-200 hover:border-accent/60 focus-within:border-accent/60",
                className
            )}
        >
            <Link
                href={href}
                className="flex h-full flex-col focus-visible:outline-none"
            >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                    <Image
                        src={coverImage}
                        alt={title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        priority={priority}
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
                    <span className="inline-flex w-fit items-center rounded-full border border-border bg-background px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                        {categoryLabel}
                    </span>
                    <h3 className="text-xl font-semibold leading-tight text-foreground transition-colors group-hover:text-accent md:text-[1.375rem]">
                        {title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                        {description}
                    </p>
                    <div className="mt-auto flex items-center gap-3 pt-2 text-xs uppercase tracking-wider text-muted-foreground">
                        <time dateTime={publishedAt}>{formatted}</time>
                        <span className="text-border" aria-hidden="true">
                            ·
                        </span>
                        <ReadingTime minutes={readingMinutes} />
                    </div>
                </div>
            </Link>
        </article>
    )
}