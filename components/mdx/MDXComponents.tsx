// components/mdx/MDXComponents.tsx
import Image, { type ImageProps } from 'next/image'
import Link from 'next/link'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import {
    AlertTriangle,
    CheckCircle2,
    Info,
    Lightbulb,
    Quote as QuoteIcon,
} from 'lucide-react'

import { cn } from '@/lib/utils'

/* ---------- Callout ---------- */

type CalloutVariant = 'info' | 'warning' | 'success' | 'tip'

type CalloutProps = {
    variant?: CalloutVariant
    title?: string
    children: ReactNode
}

type CalloutConfig = {
    Icon: typeof Info
    container: string
    iconClass: string
}

const CALLOUT_CONFIG: Record<CalloutVariant, CalloutConfig> = {
    info: {
        Icon: Info,
        container: 'border-l-blue-500 bg-blue-500/5 dark:bg-blue-500/10',
        iconClass: 'text-blue-600 dark:text-blue-400',
    },
    warning: {
        Icon: AlertTriangle,
        container: 'border-l-yellow-500 bg-yellow-500/5 dark:bg-yellow-500/10',
        iconClass: 'text-yellow-600 dark:text-yellow-400',
    },
    success: {
        Icon: CheckCircle2,
        container: 'border-l-green-500 bg-green-500/5 dark:bg-green-500/10',
        iconClass: 'text-green-600 dark:text-green-400',
    },
    tip: {
        Icon: Lightbulb,
        container: 'border-l-accent bg-accent/5 dark:bg-accent/10',
        iconClass: 'text-accent',
    },
}

function Callout({ variant = 'info', title, children }: CalloutProps) {
    const { Icon, container, iconClass } = CALLOUT_CONFIG[variant]
    return (
        <aside
            role="note"
            className={cn(
                'my-8 flex gap-4 rounded-r-lg border-l-4 p-5 sm:p-6',
                container,
            )}
        >
            <Icon
                className={cn('mt-0.5 h-5 w-5 shrink-0', iconClass)}
                strokeWidth={1.5}
                aria-hidden
            />
            <div className="min-w-0 flex-1">
                {title && (
                    <p className="mb-1 text-sm font-semibold text-foreground">{title}</p>
                )}
                <div className="text-sm leading-relaxed text-foreground/90 [&>p]:m-0 [&>p+p]:mt-2">
                    {children}
                </div>
            </div>
        </aside>
    )
}

/* ---------- MDX Image ---------- */

type MdxImageProps = Omit<ImageProps, 'placeholder'> & {
    caption?: string
}

function MdxImage({ caption, alt, className, ...props }: MdxImageProps) {
    return (
        <figure className="my-10">
            <div className="overflow-hidden rounded-xl border border-border bg-muted/30">
                <Image
                    alt={alt}
                    {...props}
                    className={cn('h-auto w-full', className)}
                    sizes="(max-width: 768px) 100vw, 768px"
                />
            </div>
            {caption && (
                <figcaption className="mt-3 text-center text-sm text-muted-foreground">
                    {caption}
                </figcaption>
            )}
        </figure>
    )
}

/* ---------- Screenshot Group ---------- */

type Screenshot = {
    src: string
    alt: string
    width: number
    height: number
    caption?: string
}

type ScreenshotGroupProps = {
    images: Screenshot[]
}

function ScreenshotGroup({ images }: ScreenshotGroupProps) {
    const gridCols =
        images.length === 2
            ? 'sm:grid-cols-2'
            : 'sm:grid-cols-2 lg:grid-cols-3'

    return (
        <div className={cn('my-10 grid grid-cols-1 gap-4', gridCols)}>
            {images.map((img) => (
                <figure key={img.src} className="m-0">
                    <div className="overflow-hidden rounded-xl border border-border bg-muted/30">
                        <Image
                            src={img.src}
                            alt={img.alt}
                            width={img.width}
                            height={img.height}
                            className="h-auto w-full"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                    </div>
                    {img.caption && (
                        <figcaption className="mt-2 text-center text-xs text-muted-foreground">
                            {img.caption}
                        </figcaption>
                    )}
                </figure>
            ))}
        </div>
    )
}

/* ---------- Quote (testimonial pull) ---------- */

type QuoteProps = {
    author: string
    role?: string
    children: ReactNode
}

function Quote({ author, role, children }: QuoteProps) {
    return (
        <figure className="my-12 border-l-4 border-accent bg-muted/20 p-6 sm:p-8">
            <QuoteIcon
                className="h-6 w-6 text-accent"
                strokeWidth={1.5}
                aria-hidden
            />
            <blockquote className="mt-3 text-lg leading-relaxed text-foreground sm:text-xl">
                {children}
            </blockquote>
            <figcaption className="mt-5 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{author}</span>
                {role && <span> — {role}</span>}
            </figcaption>
        </figure>
    )
}

/* ---------- Headings ---------- */

function H1(props: ComponentPropsWithoutRef<'h1'>) {
    return (
        <h1
            {...props}
            className="mb-6 mt-12 font-mono text-3xl font-semibold leading-tight tracking-tight text-foreground first:mt-0 sm:text-4xl"
        />
    )
}

function H2(props: ComponentPropsWithoutRef<'h2'>) {
    return (
        <h2
            {...props}
            className="mb-4 mt-12 text-2xl font-semibold leading-tight tracking-tight text-foreground first:mt-0 sm:text-3xl"
        />
    )
}

function H3(props: ComponentPropsWithoutRef<'h3'>) {
    return (
        <h3
            {...props}
            className="mb-3 mt-10 text-xl font-semibold leading-snug text-foreground first:mt-0 sm:text-2xl"
        />
    )
}

function H4(props: ComponentPropsWithoutRef<'h4'>) {
    return (
        <h4
            {...props}
            className="mb-2 mt-8 text-lg font-semibold leading-snug text-foreground first:mt-0"
        />
    )
}

/* ---------- Paragraph / inline ---------- */

function Paragraph(props: ComponentPropsWithoutRef<'p'>) {
    return (
        <p
            {...props}
            className="my-5 text-base leading-relaxed text-foreground sm:text-lg"
        />
    )
}

function MdxLink({
    href = '',
    children,
    ...props
}: ComponentPropsWithoutRef<'a'>) {
    const isInternal = href.startsWith('/') || href.startsWith('#')
    const linkClass =
        'font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2'

    if (isInternal) {
        return (
            <Link href={href} className={linkClass}>
                {children}
            </Link>
        )
    }

    // ✅ সঠিক JSX সিনট্যাক্স
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
            {...props}
        >
            {children}
        </a>
    )
}

/* ---------- Lists ---------- */

function Ul(props: ComponentPropsWithoutRef<'ul'>) {
    return (
        <ul
            {...props}
            className="my-5 ml-6 list-disc space-y-2 text-base leading-relaxed text-foreground marker:text-muted-foreground sm:text-lg"
        />
    )
}

function Ol(props: ComponentPropsWithoutRef<'ol'>) {
    return (
        <ol
            {...props}
            className="my-5 ml-6 list-decimal space-y-2 text-base leading-relaxed text-foreground marker:text-muted-foreground sm:text-lg"
        />
    )
}

function Li(props: ComponentPropsWithoutRef<'li'>) {
    return <li {...props} className="pl-1" />
}

/* ---------- Blockquote ---------- */

function Blockquote(props: ComponentPropsWithoutRef<'blockquote'>) {
    return (
        <blockquote
            {...props}
            className="my-8 border-l-4 border-accent pl-5 text-lg italic leading-relaxed text-foreground/90 sm:text-xl"
        />
    )
}

/* ---------- Code ---------- */

function InlineCode(props: ComponentPropsWithoutRef<'code'>) {
    return (
        <code
            {...props}
            className="rounded-md border border-border bg-muted/50 px-1.5 py-0.5 font-mono text-[0.9em] text-foreground"
        />
    )
}

function Pre(props: ComponentPropsWithoutRef<'pre'>) {
    return (
        <pre
            {...props}
            className="my-6 overflow-x-auto rounded-xl border border-border bg-muted/30 p-4 font-mono text-sm leading-relaxed text-foreground"
        />
    )
}

/* ---------- Rule & tables ---------- */

function Hr(props: ComponentPropsWithoutRef<'hr'>) {
    return <hr {...props} className="my-12 border-t border-border" />
}

function Table(props: ComponentPropsWithoutRef<'table'>) {
    return (
        <div className="my-8 overflow-x-auto rounded-xl border border-border">
            <table {...props} className="w-full text-left text-sm" />
        </div>
    )
}

function Thead(props: ComponentPropsWithoutRef<'thead'>) {
    return <thead {...props} className="bg-muted/30" />
}

function Th(props: ComponentPropsWithoutRef<'th'>) {
    return (
        <th
            {...props}
            className="border-b border-border px-4 py-3 font-semibold text-foreground"
        />
    )
}

function Td(props: ComponentPropsWithoutRef<'td'>) {
    return (
        <td
            {...props}
            className="border-b border-border px-4 py-3 text-foreground/90 last:border-0"
        />
    )
}

/* ---------- Strong / em ---------- */

function Strong(props: ComponentPropsWithoutRef<'strong'>) {
    return <strong {...props} className="font-semibold text-foreground" />
}

function Em(props: ComponentPropsWithoutRef<'em'>) {
    return <em {...props} className="italic" />
}

/* ---------- Export map ---------- */

export const mdxComponents = {
    // Custom components
    Callout,
    Image: MdxImage,
    ScreenshotGroup,
    Quote,
    // Standard element overrides
    h1: H1,
    h2: H2,
    h3: H3,
    h4: H4,
    p: Paragraph,
    a: MdxLink,
    ul: Ul,
    ol: Ol,
    li: Li,
    blockquote: Blockquote,
    code: InlineCode,
    pre: Pre,
    hr: Hr,
    table: Table,
    thead: Thead,
    th: Th,
    td: Td,
    strong: Strong,
    em: Em,
}

export type MDXComponentMap = typeof mdxComponents