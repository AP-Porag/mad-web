// components/tools/ToolPageShell.tsx
import Link from "next/link"

import { AdSlot } from "@/components/tools/AdSlot"
import { ToolRelatedLinks } from "@/components/tools/ToolRelatedLinks"
import { FAQ } from "@/components/shared/FAQ"
import { FeedbackReactions } from "@/components/shared/FeedbackReactions"
import { SocialShare } from "@/components/shared/SocialShare"
import { TestimonialsSection } from "@/components/shared/TestimonialsSection"
import { Button } from "@/components/ui/button"
import type { ToolData } from "@/content/tools"
import { SITE } from "@/lib/site"

type ToolPageShellProps = {
    tool: ToolData
    children: React.ReactNode
}

export function ToolPageShell({ tool, children }: ToolPageShellProps): React.JSX.Element {
    const toolUrl = `${SITE.url}/tools/${tool.slug}`
    const [firstSection, ...restSections] = tool.supportingContent

    return (
        <main>
            <section className="border-b border-border bg-background" aria-labelledby="tool-hero-heading">
                <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
                    <p className="text-xs uppercase tracking-wider text-accent">Free tool</p>
                    <h1
                        id="tool-hero-heading"
                        className="mt-3 font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                    >
                        {tool.longTitle}
                        <span className="text-accent">.</span>
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                        {tool.tagline}
                    </p>

                    <div className="mt-8 sm:mt-10">{children}</div>
                </div>
            </section>

            <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
                <div className="py-8">
                    <AdSlot size="rectangle" position="in-content" />
                </div>

                <article className="prose-tool space-y-10">
                    {firstSection ? (
                        <section aria-labelledby={`section-${slugify(firstSection.heading)}`}>
                            <h2
                                id={`section-${slugify(firstSection.heading)}`}
                                className="font-mono text-2xl font-semibold tracking-tight text-foreground"
                            >
                                {firstSection.heading}
                            </h2>
                            <SectionBody body={firstSection.body} />
                        </section>
                    ) : null}

                    <div className="py-4">
                        <AdSlot size="leaderboard" position="in-content" />
                    </div>

                    {restSections.map((section) => (
                        <section key={section.heading} aria-labelledby={`section-${slugify(section.heading)}`}>
                            <h2
                                id={`section-${slugify(section.heading)}`}
                                className="font-mono text-2xl font-semibold tracking-tight text-foreground"
                            >
                                {section.heading}
                            </h2>
                            <SectionBody body={section.body} />
                        </section>
                    ))}
                </article>

                <div className="mt-12 border-t border-border pt-12">
                    <h2 className="font-mono text-2xl font-semibold tracking-tight text-foreground">
                        Common questions
                    </h2>
                    <div className="mt-6">
                        <FAQ items={tool.faqs} withJsonLd={false} />
                    </div>
                </div>

                <div className="mt-12">
                    <TestimonialsSection context={`tool:${tool.slug}`} variant="grid" limit={2} />
                </div>

                <div className="py-10">
                    <AdSlot size="leaderboard" position="footer" />
                </div>

                <div className="mt-2">
                    <ToolRelatedLinks
                        relatedServices={tool.relatedServices}
                        relatedBlogs={tool.relatedBlogs}
                        relatedCaseStudies={tool.relatedCaseStudies}
                    />
                </div>

                <div className="mt-12 space-y-8 border-t border-border pt-10">
                    <FeedbackReactions pageType="tool" slug={tool.slug} />
                    <SocialShare url={toolUrl} title={`${tool.title} — Mad Brain`} description={tool.metaDescription} />
                </div>
            </div>

            <section
                aria-labelledby="tool-cta-heading"
                className="mt-16 bg-foreground text-background"
            >
                <div className="mx-auto w-full max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-16">
                    <h2
                        id="tool-cta-heading"
                        className="font-mono text-2xl font-semibold tracking-tight sm:text-3xl"
                    >
                        Have a project in mind?
                    </h2>
                    <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-background/80">
                        Tell us what you&apos;re trying to build. We&apos;ll send a scoped estimate within 24 hours.
                    </p>
                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Button asChild size="lg" variant="secondary">
                            <Link href="/book">Book a 15-min call</Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background"
                        >
                            <Link href="/contact">Send us a message</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </main>
    )
}

function SectionBody({ body }: { body: string }): React.JSX.Element {
    const paragraphs = body.split("\n\n").filter(Boolean)
    return (
        <div className="mt-4 space-y-4">
            {paragraphs.map((paragraph, index) => (
                <p key={index} className="text-base leading-7 text-muted-foreground">
                    {paragraph}
                </p>
            ))}
        </div>
    )
}

function slugify(value: string): string {
    return value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
}