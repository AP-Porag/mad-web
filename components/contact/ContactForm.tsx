// components/contact/ContactForm.tsx
"use client"

import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Honeypot } from "@/components/shared/Honeypot"
import { Turnstile } from "@/components/shared/Turnstile"
import { useBotProtection } from "@/components/shared/useBotProtection"
import { BOT_ACTIONS, getBotErrorMessage } from "@/lib/bot-protection-shared"

const BUDGET_OPTIONS = [
    "Under $1,500",
    "$1,500–$5,000",
    "$5,000–$15,000",
    "$15,000+",
    "Not sure yet",
] as const

const TIMELINE_OPTIONS = [
    "ASAP",
    "Within 1 month",
    "1-3 months",
    "Just exploring",
] as const

const contactSchema = z.object({
    name: z.string().min(1, "Please tell us your name.").max(120),
    email: z.string().min(1, "Work email is required.").email("Enter a valid email address."),
    company: z.string().max(160).optional().or(z.literal("")),
    description: z
        .string()
        .min(30, "Give us at least 30 characters so we can help.")
        .max(1000, "Keep it under 1000 characters."),
    budget: z.enum(BUDGET_OPTIONS, { message: "Pick a budget range." }),
    timeline: z.enum(TIMELINE_OPTIONS, { message: "Pick a timeline." }),
})

type ContactValues = z.infer<typeof contactSchema>

const DEFAULT_VALUES: ContactValues = {
    name: "",
    email: "",
    company: "",
    description: "",
    budget: "Not sure yet",
    timeline: "Just exploring",
}

export function ContactForm(): React.JSX.Element {
    const [submitted, setSubmitted] = useState(false)
    const bot = useBotProtection(BOT_ACTIONS.contact)

    const form = useForm<ContactValues>({
        resolver: zodResolver(contactSchema),
        defaultValues: DEFAULT_VALUES,
        mode: "onBlur",
    })

    async function onSubmit(values: ContactValues): Promise<void> {
        try {
            const botFields = await bot.collect()
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...values, ...botFields }),
            })

            if (!res.ok) {
                const botMessage = getBotErrorMessage(await res.json().catch(() => null))
                if (botMessage) {
                    bot.reset()
                    toast.error(botMessage)
                    return
                }
                throw new Error(`Request failed: ${res.status}`)
            }

            setSubmitted(true)
            toast.success("Thanks — we got it. Reply within 24 hours.")
            form.reset(DEFAULT_VALUES)
        } catch {
            bot.reset()
            toast.error(
                "Something went wrong. Try again or email hello@madbrain.dev directly.",
            )
        }
    }

    if (submitted) {
        return (
            <div
                role="status"
                className="rounded-xl border border-border bg-card p-8 text-center"
            >
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <CheckCircle2 aria-hidden="true" className="size-6" strokeWidth={1.5} />
                </span>
                <h3 className="mt-4 font-mono text-xl font-semibold tracking-tight text-foreground">
                    Message received
                </h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                    We read every message ourselves. Expect a reply within 24 hours, usually
                    with a few questions and a scoped estimate.
                </p>
                <Button
                    type="button"
                    variant="outline"
                    className="mt-6"
                    onClick={() => setSubmitted(false)}
                >
                    Send another message
                </Button>
            </div>
        )
    }

    const isSubmitting = form.formState.isSubmitting

    return (
        <form
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
            className="rounded-xl border border-border bg-card p-6 sm:p-8"
        >
            <FieldGroup>
                <Controller
                    name="name"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                            <Input
                                {...field}
                                id={field.name}
                                autoComplete="name"
                                placeholder="Your name"
                                aria-invalid={fieldState.invalid}
                                className="focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                            />
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />

                <Controller
                    name="email"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>Work email</FieldLabel>
                            <Input
                                {...field}
                                id={field.name}
                                type="email"
                                inputMode="email"
                                autoComplete="email"
                                placeholder="you@company.com"
                                aria-invalid={fieldState.invalid}
                                className="focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                            />
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />

                <Controller
                    name="company"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>
                                Company <span className="text-muted-foreground">(optional)</span>
                            </FieldLabel>
                            <Input
                                {...field}
                                id={field.name}
                                autoComplete="organization"
                                placeholder="Company name"
                                aria-invalid={fieldState.invalid}
                                className="focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                            />
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />

                <Controller
                    name="description"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>Project description</FieldLabel>
                            <Textarea
                                {...field}
                                id={field.name}
                                rows={5}
                                placeholder="What are you building? What's the problem you need solved?"
                                aria-invalid={fieldState.invalid}
                                className="resize-y focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                            />
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />

                <div className="grid gap-6 sm:grid-cols-2">
                    <Controller
                        name="budget"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>Budget range</FieldLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <SelectTrigger
                                        id={field.name}
                                        aria-invalid={fieldState.invalid}
                                        className="focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                                    >
                                        <SelectValue placeholder="Select a range" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {BUDGET_OPTIONS.map((option) => (
                                            <SelectItem key={option} value={option}>
                                                {option}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />

                    <Controller
                        name="timeline"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor={field.name}>Timeline</FieldLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <SelectTrigger
                                        id={field.name}
                                        aria-invalid={fieldState.invalid}
                                        className="focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                                    >
                                        <SelectValue placeholder="Select a timeline" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {TIMELINE_OPTIONS.map((option) => (
                                            <SelectItem key={option} value={option}>
                                                {option}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />
                </div>

                <Honeypot id="contact-website" onMount={bot.honeypot} />
                <Turnstile {...bot.turnstileProps} />

                <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                    {isSubmitting ? (
                        <>
                            <Loader2 aria-hidden="true" className="size-4 animate-spin" strokeWidth={1.5} />
                            Sending
                        </>
                    ) : (
                        <>
                            Send
                            <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
                        </>
                    )}
                </Button>
            </FieldGroup>
        </form>
    )
}