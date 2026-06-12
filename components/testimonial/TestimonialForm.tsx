// components/testimonial/TestimonialForm.tsx
"use client"

import { useRouter } from "next/navigation"
import { useRef, useState } from "react"

import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Star, Upload, X } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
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

    const form = useForm<TestimonialValues>({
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

    const attribution = form.watch("attribution")
    const useLogo = form.watch("useLogo")
    const rating = form.watch("rating")
    const testimonialValue = form.watch("testimonial")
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
            form.setValue("logoDataUrl", result ?? undefined)
        }
        reader.readAsDataURL(file)
    }

    function clearLogo(): void {
        setLogoPreview(null)
        form.setValue("logoDataUrl", undefined)
        if (fileInputRef.current) fileInputRef.current.value = ""
    }

    async function onSubmit(values: TestimonialValues): Promise<void> {
        const payload = {
            ...values,
            logoDataUrl: showLogoUpload ? values.logoDataUrl : undefined,
            rating: values.rating === 0 ? undefined : values.rating,
        }

        try {
            const res = await fetch("/api/testimonial", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            })
            if (!res.ok) throw new Error("request_failed")
            toast.success("Got it — thank you for sharing.")
            router.push("/share-your-experience/received")
        } catch {
            toast.error("Something went wrong. Try again or email hello@madbrain.dev.")
        }
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8"
                noValidate
            >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>First name</FormLabel>
                                <FormControl>
                                    <Input placeholder="Jordan" autoComplete="given-name" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="lastInitial"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Last initial{" "}
                                    <span className="font-normal text-muted-foreground">(optional)</span>
                                </FormLabel>
                                <FormControl>
                                    <Input placeholder="M." {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                        control={form.control}
                        name="role"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Role or title{" "}
                                    <span className="font-normal text-muted-foreground">(optional)</span>
                                </FormLabel>
                                <FormControl>
                                    <Input placeholder="Operations Lead" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Company{" "}
                                    <span className="font-normal text-muted-foreground">(optional)</span>
                                </FormLabel>
                                <FormControl>
                                    <Input placeholder="Northwind Logistics" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                        control={form.control}
                        name="industry"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Industry{" "}
                                    <span className="font-normal text-muted-foreground">(optional)</span>
                                </FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Choose one" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {INDUSTRIES.map((item) => (
                                            <SelectItem key={item} value={item}>
                                                {item}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Country{" "}
                                    <span className="font-normal text-muted-foreground">(optional)</span>
                                </FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Choose one" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {COUNTRIES.map((item) => (
                                            <SelectItem key={item} value={item}>
                                                {item}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="projectType"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>
                                What did we build?{" "}
                                <span className="font-normal text-muted-foreground">(optional)</span>
                            </FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Choose the closest match" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {projectTypes.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="testimonial"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Your testimonial</FormLabel>
                            <FormControl>
                                <Textarea
                                    rows={5}
                                    placeholder="What was the problem, what did we build, and what changed afterward?"
                                    className="resize-y"
                                    {...field}
                                />
                            </FormControl>
                            <FormDescription className="flex justify-between">
                                <span>A few honest sentences are perfect.</span>
                                <span aria-live="polite">{testimonialValue.length}/500</span>
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="rating"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>
                                Rating{" "}
                                <span className="font-normal text-muted-foreground">(optional)</span>
                            </FormLabel>
                            <FormControl>
                                <div className="flex items-center gap-1" role="group" aria-label="Star rating">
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
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="attribution"
                    render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>How should we attribute this?</FormLabel>
                            <FormControl>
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
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {attribution === "full" ? (
                    <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Full name to display</FormLabel>
                                <FormControl>
                                    <Input placeholder="Jordan Mitchell" autoComplete="name" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                ) : null}

                {attribution !== "anonymous" ? (
                    <FormField
                        control={form.control}
                        name="useLogo"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-start gap-3 rounded-lg border border-border bg-card p-4">
                                <FormControl>
                                    <Checkbox
                                        checked={field.value}
                                        onCheckedChange={(checked) => {
                                            const next = checked === true
                                            field.onChange(next)
                                            if (!next) clearLogo()
                                        }}
                                    />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                    <FormLabel className="font-normal">
                                        May we use your company logo?
                                    </FormLabel>
                                    <FormDescription>
                                        Only shown alongside your testimonial. Optional.
                                    </FormDescription>
                                </div>
                            </FormItem>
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

                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input
                                    type="email"
                                    placeholder="you@company.com"
                                    autoComplete="email"
                                    {...field}
                                />
                            </FormControl>
                            <FormDescription>
                                For verification only. Never displayed publicly.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="consent"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-start gap-3 rounded-lg border border-border bg-card p-4">
                            <FormControl>
                                <Checkbox
                                    checked={field.value}
                                    onCheckedChange={(checked) => field.onChange(checked === true)}
                                />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel className="font-normal">
                                    I&apos;m okay with Mad Brain using this testimonial on their website
                                    and marketing materials.
                                </FormLabel>
                                <FormMessage />
                            </div>
                        </FormItem>
                    )}
                />

                <Button
                    type="submit"
                    size="lg"
                    disabled={form.formState.isSubmitting}
                    className="w-full sm:w-auto"
                >
                    {form.formState.isSubmitting ? (
                        <>
                            <Loader2 className="size-4 animate-spin" strokeWidth={1.5} />
                            Sending
                        </>
                    ) : (
                        "Share it →"
                    )}
                </Button>
            </form>
        </Form>
    )
}