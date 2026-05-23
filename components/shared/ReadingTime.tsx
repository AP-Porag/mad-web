// components/shared/ReadingTime.tsx
import { Clock } from "lucide-react"

import { cn } from "@/lib/utils"

type ReadingTimeProps = {
    readonly minutes: number
    readonly className?: string
}

export function ReadingTime({
                                minutes,
                                className,
                            }: ReadingTimeProps): React.ReactElement {
    const rounded = Math.max(1, Math.round(minutes))
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 text-sm text-muted-foreground",
                className,
            )}
            aria-label={`Estimated reading time: ${rounded} minutes`}
        >
      <Clock
          aria-hidden="true"
          className="h-3.5 w-3.5"
          strokeWidth={1.5}
      />
      <span>{rounded} min read</span>
    </span>
    )
}
