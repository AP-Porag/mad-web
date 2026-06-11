// components/estimator/ProgressBar.tsx
"use client"

import { cn } from "@/lib/utils"

type ProgressBarProps = {
    current: number
    total: number
}

export function ProgressBar({ current, total }: ProgressBarProps): React.JSX.Element {
    const percent = Math.round((current / total) * 100)
    return (
        <div className="w-full">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-muted-foreground">
                <span>
                    Step {current} of {total}
                </span>
                <span>{percent}%</span>
            </div>
            <div
                className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"
                role="progressbar"
                aria-valuenow={current}
                aria-valuemin={0}
                aria-valuemax={total}
                aria-label="Estimator progress"
            >
                <div
                    className={cn("h-full rounded-full bg-accent transition-all duration-300 ease-out")}
                    style={{ width: `${percent}%` }}
                />
            </div>
        </div>
    )
}