// components/shared/Logo.tsx
import { cn } from "@/lib/utils"

type LogoSize = "sm" | "md" | "lg"
type LogoVariant = "full" | "mark"

interface LogoProps {
    size?: LogoSize
    variant?: LogoVariant
    className?: string
}

const markSizes: Record<LogoSize, string> = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-16 w-16",
}

const wordmarkSizes: Record<LogoSize, string> = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
}

const gapSizes: Record<LogoSize, string> = {
    sm: "gap-2",
    md: "gap-2.5",
    lg: "gap-3",
}

export function Logo({
    size = "md",
    variant = "full",
    className,
}: LogoProps): React.ReactElement {
    return (
        <span
            className={cn("inline-flex items-center", gapSizes[size], className)}
            role="img"
            aria-label="madbrain.dev"
        >
            <svg
                viewBox="0 0 40 40"
                xmlns="http://www.w3.org/2000/svg"
                className={cn("shrink-0", markSizes[size])}
                aria-hidden="true"
                focusable="false"
            >
                <rect width="40" height="40" rx="8" className="fill-accent" />
                <text
                    x="20"
                    y="29"
                    textAnchor="middle"
                    fontSize="26"
                    fontWeight={600}
                    className="font-mono fill-white"
                >
                    M
                </text>
            </svg>
            {variant === "full" && (
                <span
                    className={cn(
                        "font-mono font-medium tracking-tight leading-none whitespace-nowrap",
                        wordmarkSizes[size],
                    )}
                >
                    <span className="text-foreground">madbrain</span>
                    <span className="text-accent">.</span>
                    <span className="text-muted-foreground">dev</span>
                </span>
            )}
        </span>
    )
}