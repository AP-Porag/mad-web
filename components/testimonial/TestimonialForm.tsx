// components/testimonial/TestimonialForm.tsx
"use client"

import { useRouter } from "next/navigation"
import { useRef, useState } from "react"

import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Star, Upload, X } from "lucide-react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { BOT_ACTIONS, getBotErrorMessage } from "@/lib/bot-protection-shared"
import { cn } from "@/lib/utils"

import { Honeypot } from "@/components/shared/Honeypot"
import { Turnstile } from "@/components/shared/Turnstile"
import { useBotProtection } from "@/components/shared/useBotProtection"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

type ProjectTypeOption = { value: string; label: string }

type TestimonialFormProps = {
    projectTypes: ProjectTypeOption[]
}

const INDUSTRIES: string[] = [
    "Logistics & supply chain",
    "Recruiting & HR",
    "Health & wellness",
    "Ecommerce & retail",
    "Legal & professional services",
    "Healthcare",
    "Finance & fintech",
    "Education",
    "Real estate",
    "Manufacturing",
    "Other",
]

const COUNTRIES: string[] = [
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "New Zealand",
    "Germany",
    "Netherlands",
    "Ireland",
    "Other",
]

const MAX_LOGO_BYTES = 1024 * 1024 // 1MB

const testimonialSchema = z.object({
    firstName: z.string().min(1, "Please add your first name.").max(50),
    lastInitial: z.string().max(5).optional().or(z.literal("")),
    fullName: z.string().max(120).optional().or(z.literal("")),
    role: z.string().max(80).optional().or(z.literal("")),
    company: z.string().max(80).optional().or(z.literal("")),
    industry: z.string().max(60).optional().or(z.literal("")),
    country: z.string().max(60).optional().or(z.literal("")),
    projectType: z.string().max(60).optional().or(z.literal("")),
    testimonial: z
        .string()
        .min(30, "A little more detail helps — at least 30 characters.")
        .max(500, "Please keep it under 500 characters."),
    rating: z.number().int().min(0).max(5),
    attribution: z.enum(["initial", "full", "anonymous"]),
    useLogo: z.boolean(),
    logoDataUrl: z.string().optional(),
    email: z.string().email("Please enter a valid email."),
    consent: z.literal(true, {
        errorMap: () => ({ message: "We need your permission to publish this." }),
    }),
})

type TestimonialValues = z.infer<typeof testimonialSchema>

export function TestimonialForm({
    projectTypes,
}: TestimonialFormProps): React.ReactElement {
    const router = useRouter()
    const fileInputRef = useRef<HTMLInputElement>(null)
    const [logoPreview, setLogoPreview] = useState<string | null>(null)
    const bot = useBotProtection(BOT_ACTIONS.testimonial)

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        control,
        formState: { errors, isSubmitting },
    } = useForm<TestimonialValues>({
        resolver: zodResolver(testimonialSchema),
        defaultValues: {
            firstName: "",
            lastInitial: "",
            fullName: "",
            role: "",
            company: "",
            industry: "",
            country: "",
            projectType: "",
            testimonial: "",
            rating: 0,
            attribution: "initial",
            useLogo: false,
            logoDataUrl: undefined,
            email: "",
            consent: false as unknown as true,
        },
    })

    const attribution = watch("attribution")
    const useLogo = watch("useLogo")
    const rating = watch("rating")
    const testimonialValue = watch("testimonial")
    const showLogoUpload = useLogo && attribution !== "anonymous"

    function handleLogoSelect(event: React.ChangeEvent<HTMLInputElement>): void {
        const file = event.target.files?.[0]
        if (!file) return
        if (!file.type.startsWith("image/")) {
            toast.error("Please choose an image file.")
            return
        }
        if (file.size > MAX_LOGO_BYTES) {
            toast.error("That image is over 1MB. Please pick a smaller one.")
            return
        }
        const reader = new FileReader()
        reader.onload = () => {
            const result = typeof reader.result === "string" ? reader.result : null
            setLogoPreview(result)
            setValue("logoDataUrl", result ?? undefined)
        }
        reader.readAsDataURL(file)
    }

    function clearLogo(): void {
        setLogoPreview(null)
        setValue("logoDataUrl", undefined)
        if (fileInputRef.current) fileInputRef.current.value = ""
    }

    async function onSubmit(values: TestimonialValues): Promise<void> {
        const payload = {
            ...values,
            logoDataUrl: showLogoUpload ? values.logoDataUrl : undefined,
            rating: values.rating === 0 ? undefined : values.rating,
        }

        try {
            const botFields = await bot.collect()
            const res = await fetch("/api/testimonial", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...payload, ...botFields }),
            })
            if (!res.ok) {
                const botMessage = getBotErrorMessage(await res.json().catch(() => null))
                if (botMessage) {
                    bot.reset()
                    toast.error(botMessage)
                    return
                }
                throw new Error("request_failed")
            }
            toast.success("Got it — thank you for sharing.")
            router.push("/share-your-experience/received")
        } catch {
            bot.reset()
            toast.error("Something went wrong. Try again or email hello@madbrain.dev.")
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <FieldGroup className="space-y-8">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field data-invalid={!!errors.firstName}>
                        <FieldLabel htmlFor="firstName">First name</FieldLabel>
                        <Input
                            id="firstName"
                            placeholder="Jordan"
                            autoComplete="given-name"
                            aria-invalid={!!errors.firstName}
                            {...register("firstName")}
                        />
                        {errors.firstName ? (
                            <FieldError>{errors.firstName.message}</FieldError>
                        ) : null}
                    </Field>

                    <Field data-invalid={!!errors.lastInitial}>
                        <FieldLabel htmlFor="lastInitial">
                            Last initial{" "}
                            <span className="font-normal text-muted-foreground">(optional)</span>
                        </FieldLabel>
                        <Input
                            id="lastInitial"
                            placeholder="M."
                            aria-invalid={!!errors.lastInitial}
                            {...register("lastInitial")}
                        />
                        {errors.lastInitial ? (
                            <FieldError>{errors.lastInitial.message}</FieldError>
                        ) : null}
                    </Field>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field data-invalid={!!errors.role}>
                        <FieldLabel htmlFor="role">
                            Role or title{" "}
                            <span className="font-normal text-muted-foreground">(optional)</span>
                        </FieldLabel>
                        <Input
                            id="role"
                            placeholder="Operations Lead"
                            aria-invalid={!!errors.role}
                            {...register("role")}
                        />
                        {errors.role ? <FieldError>{errors.role.message}</FieldError> : null}
                    </Field>

                    <Field data-invalid={!!errors.company}>
                        <FieldLabel htmlFor="company">
                            Company{" "}
                            <span className="font-normal text-muted-foreground">(optional)</span>
                        </FieldLabel>
                        <Input
                            id="company"
                            placeholder="Northwind Logistics"
                            aria-invalid={!!errors.company}
                            {...register("company")}
                        />
                        {errors.company ? (
                            <FieldError>{errors.company.message}</FieldError>
                        ) : null}
                    </Field>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Controller
                        control={control}
                        name="industry"
                        render={({ field, fieldState }) => (
                            <Field data-invalid={!!fieldState.error}>
                                <FieldLabel htmlFor="industry">
                                    Industry{" "}
                                    <span className="font-normal text-muted-foreground">
                                        (optional)
                                    </span>
                                </FieldLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <SelectTrigger
                                        id="industry"
                                        aria-invalid={!!fieldState.error}
                                    >
                                        <SelectValue placeholder="Choose one" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {INDUSTRIES.map((item) => (
                                            <SelectItem key={item} value={item}>
                                                {item}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {fieldState.error ? (
                                    <FieldError>{fieldState.error.message}</FieldError>
                                ) : null}
                            </Field>
                        )}
                    />

                    <Controller
                        control={control}
                        name="country"
                        render={({ field, fieldState }) => (
                            <Field data-invalid={!!fieldState.error}>
                                <FieldLabel htmlFor="country">
                                    Country{" "}
                                    <span className="font-normal text-muted-foreground">
                                        (optional)
                                    </span>
                                </FieldLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <SelectTrigger id="country" aria-invalid={!!fieldState.error}>
                                        <SelectValue placeholder="Choose one" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {COUNTRIES.map((item) => (
                                            <SelectItem key={item} value={item}>
                                                {item}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {fieldState.error ? (
                                    <FieldError>{fieldState.error.message}</FieldError>
                                ) : null}
                            </Field>
                        )}
                    />
                </div>

                <Controller
                    control={control}
                    name="projectType"
                    render={({ field, fieldState }) => (
                        <Field data-invalid={!!fieldState.error}>
                            <FieldLabel htmlFor="projectType">
                                What did we build?{" "}
                                <span className="font-normal text-muted-foreground">
                                    (optional)
                                </span>
                            </FieldLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                                <SelectTrigger id="projectType" aria-invalid={!!fieldState.error}>
                                    <SelectValue placeholder="Choose the closest match" />
                                </SelectTrigger>
                                <SelectContent>
                                    {projectTypes.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {fieldState.error ? (
                                <FieldError>{fieldState.error.message}</FieldError>
                            ) : null}
                        </Field>
                    )}
                />

                <Field data-invalid={!!errors.testimonial}>
                    <FieldLabel htmlFor="testimonial">Your testimonial</FieldLabel>
                    <Textarea
                        id="testimonial"
                        rows={5}
                        placeholder="What was the problem, what did we build, and what changed afterward?"
                        className="resize-y"
                        aria-invalid={!!errors.testimonial}
                        aria-describedby="testimonial-hint"
                        {...register("testimonial")}
                    />
                    <FieldDescription
                        id="testimonial-hint"
                        className="flex justify-between"
                    >
                        <span>A few honest sentences are perfect.</span>
                        <span aria-live="polite">{testimonialValue.length}/500</span>
                    </FieldDescription>
                    {errors.testimonial ? (
                        <FieldError>{errors.testimonial.message}</FieldError>
                    ) : null}
                </Field>

                <Controller
                    control={control}
                    name="rating"
                    render={({ field, fieldState }) => (
                        <Field data-invalid={!!fieldState.error}>
                            <FieldLabel asChild>
                                <span>
                                    Rating{" "}
                                    <span className="font-normal text-muted-foreground">
                                        (optional)
                                    </span>
                                </span>
                            </FieldLabel>
                            <div
                                className="flex items-center gap-1"
                                role="group"
                                aria-label="Star rating"
                            >
                                {[1, 2, 3, 4, 5].map((value) => (
                                    <button
                                        key={value}
                                        type="button"
                                        aria-label={`${value} star${value > 1 ? "s" : ""}`}
                                        aria-pressed={rating >= value}
                                        onClick={() => field.onChange(rating === value ? 0 : value)}
                                        className="rounded-md p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                                    >
                                        <Star
                                            className={cn(
                                                "size-6",
                                                rating >= value
                                                    ? "fill-accent text-accent"
                                                    : "text-muted-foreground"
                                            )}
                                            strokeWidth={1.5}
                                        />
                                    </button>
                                ))}
                            </div>
                            {fieldState.error ? (
                                <FieldError>{fieldState.error.message}</FieldError>
                            ) : null}
                        </Field>
                    )}
                />

                <Controller
                    control={control}
                    name="attribution"
                    render={({ field, fieldState }) => (
                        <Field data-invalid={!!fieldState.error}>
                            <FieldLabel asChild>
                                <span>How should we attribute this?</span>
                            </FieldLabel>
                            <RadioGroup
                                onValueChange={field.onChange}
                                value={field.value}
                                className="flex flex-col gap-3"
                            >
                                <Label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-card p-3 font-normal">
                                    <RadioGroupItem value="initial" />
                                    First name + last initial only
                                </Label>
                                <Label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-card p-3 font-normal">
                                    <RadioGroupItem value="full" />
                                    Full name
                                </Label>
                                <Label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-card p-3 font-normal">
                                    <RadioGroupItem value="anonymous" />
                                    Anonymous
                                </Label>
                            </RadioGroup>
                            {fieldState.error ? (
                                <FieldError>{fieldState.error.message}</FieldError>
                            ) : null}
                        </Field>
                    )}
                />

                {attribution === "full" ? (
                    <Field data-invalid={!!errors.fullName}>
                        <FieldLabel htmlFor="fullName">Full name to display</FieldLabel>
                        <Input
                            id="fullName"
                            placeholder="Jordan Mitchell"
                            autoComplete="name"
                            aria-invalid={!!errors.fullName}
                            {...register("fullName")}
                        />
                        {errors.fullName ? (
                            <FieldError>{errors.fullName.message}</FieldError>
                        ) : null}
                    </Field>
                ) : null}

                {attribution !== "anonymous" ? (
                    <Controller
                        control={control}
                        name="useLogo"
                        render={({ field }) => (
                            <Field
                                orientation="horizontal"
                                className="items-start rounded-lg border border-border bg-card p-4"
                            >
                                <Checkbox
                                    id="useLogo"
                                    checked={field.value}
                                    onCheckedChange={(checked) => {
                                        const next = checked === true
                                        field.onChange(next)
                                        if (!next) clearLogo()
                                    }}
                                />
                                <FieldContent>
                                    <FieldLabel htmlFor="useLogo" className="font-normal">
                                        May we use your company logo?
                                    </FieldLabel>
                                    <FieldDescription>
                                        Only shown alongside your testimonial. Optional.
                                    </FieldDescription>
                                </FieldContent>
                            </Field>
                        )}
                    />
                ) : null}

                {showLogoUpload ? (
                    <div className="space-y-3">
                        <Label htmlFor="logo-upload">Logo file</Label>
                        {logoPreview ? (
                            <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-4">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={logoPreview}
                                    alt="Logo preview"
                                    className="h-10 w-auto max-w-[160px] object-contain"
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={clearLogo}
                                    className="ml-auto"
                                >
                                    <X className="size-4" strokeWidth={1.5} />
                                    Remove
                                </Button>
                            </div>
                        ) : (
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-card px-4 py-6 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                            >
                                <Upload className="size-4" strokeWidth={1.5} />
                                Upload a PNG or SVG (max 1MB)
                            </button>
                        )}
                        <input
                            ref={fileInputRef}
                            id="logo-upload"
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={handleLogoSelect}
                        />
                    </div>
                ) : null}

                <Field data-invalid={!!errors.email}>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        aria-describedby="email-hint"
                        {...register("email")}
                    />
                    <FieldDescription id="email-hint">
                        For verification only. Never displayed publicly.
                    </FieldDescription>
                    {errors.email ? <FieldError>{errors.email.message}</FieldError> : null}
                </Field>

                <Controller
                    control={control}
                    name="consent"
                    render={({ field, fieldState }) => (
                        <Field
                            orientation="horizontal"
                            data-invalid={!!fieldState.error}
                            className="items-start rounded-lg border border-border bg-card p-4"
                        >
                            <Checkbox
                                id="consent"
                                checked={field.value === true}
                                onCheckedChange={(checked) => field.onChange(checked === true)}
                                aria-invalid={!!fieldState.error}
                            />
                            <FieldContent>
                                <FieldLabel htmlFor="consent" className="font-normal">
                                    I&apos;m okay with Mad Brain using this testimonial on their
                                    website and marketing materials.
                                </FieldLabel>
                                {fieldState.error ? (
                                    <FieldError>{fieldState.error.message}</FieldError>
                                ) : null}
                            </FieldContent>
                        </Field>
                    )}
                />

                <Honeypot id="testimonial-website" onMount={bot.honeypot} />
                <Turnstile {...bot.turnstileProps} />

                <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="size-4 animate-spin" strokeWidth={1.5} />
                            Sending
                        </>
                    ) : (
                        "Share it →"
                    )}
                </Button>
            </FieldGroup>
        </form>
    )
}