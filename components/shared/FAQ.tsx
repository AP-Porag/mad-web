// components/shared/FAQ.tsx
import * as React from "react"

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { JsonLd } from "@/components/shared/JsonLd"
import { buildFaqJsonLd } from "@/lib/seo"
import { cn } from "@/lib/utils"

export type FAQItem = {
    question: string
    answer: string
}

type FAQProps = {
    items: FAQItem[]
    /**
     * id for the JSON-LD <script> tag. Override when multiple FAQs render on the
     * same page to avoid duplicate ids (and only emit JSON-LD on one of them).
     */
    id?: string
    /**
     * When false, renders the visual accordion only and skips FAQPage JSON-LD.
     * Use this for secondary FAQ sections on a page that already emits FAQPage.
     */
    withJsonLd?: boolean
    /**
     * Optional className for the wrapping accordion element.
     */
    className?: string
}

export function FAQ({
    items,
    id = "faq-jsonld",
    withJsonLd = true,
    className,
}: FAQProps): React.JSX.Element {
    if (items.length === 0) {
        return <></>
    }

    const faqJsonLd = withJsonLd ? buildFaqJsonLd(items) : null

    return (
        <>
            {faqJsonLd ? <JsonLd id={id} data={faqJsonLd} /> : null}

            <Accordion
                type="single"
                collapsible
                className={cn("flex w-full flex-col gap-3", className)}
            >
                {items.map((item, index) => (
                    <AccordionItem
                        key={`${item.question}-${index}`}
                        value={`item-${index}`}
                        className={cn(
                            "rounded-xl border border-border bg-background",
                            "data-[state=open]:border-foreground/30"
                        )}
                    >
                        <AccordionTrigger
                            className={cn(
                                "px-5 py-4 text-left text-base font-semibold text-foreground hover:no-underline",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                            )}
                        >
                            {item.question}
                        </AccordionTrigger>
                        <AccordionContent className="px-5 pb-5 pt-0">
                            <p className="text-base leading-relaxed text-muted-foreground">
                                {item.answer}
                            </p>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </>
    )
}