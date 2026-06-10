// components/home/HomeFaq.tsx
"use client"

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

type FaqItem = {
    question: string
    answer: string
}

type HomeFaqProps = {
    faqs: FaqItem[]
}

export function HomeFaq({ faqs }: HomeFaqProps): React.JSX.Element {
    return (
        <section
            aria-labelledby="faq-heading"
            className="border-b border-border"
        >
            <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
                <div className="text-center">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                        Common questions
                    </p>
                    <h2
                        id="faq-heading"
                        className="mt-3 font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
                    >
                        Before you reach out.
                    </h2>
                    <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                        Quick answers to what most teams ask first.
                    </p>
                </div>

                <Accordion type="single" collapsible className="mt-12 w-full">
                    {faqs.map((faq, i) => (
                        <AccordionItem key={i} value={`faq-${i}`} className="border-border">
                            <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:text-accent">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    )
}