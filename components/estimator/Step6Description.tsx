// components/estimator/Step6Description.tsx
"use client"

import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type Step6DescriptionProps = {
    value: string
    onChange: (value: string) => void
}

const MIN_LENGTH = 20

export function Step6Description({ value, onChange }: Step6DescriptionProps): React.JSX.Element {
    const remaining = MIN_LENGTH - value.trim().length
    const tooShort = value.trim().length > 0 && remaining > 0

    return (
        <fieldset>
            <legend className="font-mono text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                Describe your project in one sentence
            </legend>
            <p className="mt-2 text-sm text-muted-foreground">
                This is the most useful thing you can tell us. Plain words are fine.
            </p>
            <div className="mt-6">
                <Label htmlFor="project-description" className="sr-only">
                    Project description
                </Label>
                <Textarea
                    id="project-description"
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    rows={4}
                    placeholder="e.g. A web app that turns our 12 order spreadsheets into one dashboard for the warehouse team."
                    aria-describedby="description-help"
                    className="resize-none"
                />
                <p
                    id="description-help"
                    className={tooShort ? "mt-2 text-xs text-destructive" : "mt-2 text-xs text-muted-foreground"}
                >
                    {tooShort ? `A little more detail, please — ${remaining} more characters.` : "At least one full sentence."}
                </p>
            </div>
        </fieldset>
    )
}