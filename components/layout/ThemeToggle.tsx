// components/layout/ThemeToggle.tsx
"use client"

import { useEffect, useState } from "react"
import { useTheme } from "@/components/layout/ThemeProvider"
import { Laptop, Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"

const ORDER = ["system", "light", "dark"] as const
type ThemeValue = (typeof ORDER)[number]

function isThemeValue(value: string | undefined): value is ThemeValue {
    return value === "system" || value === "light" || value === "dark"
}

export function ThemeToggle(): React.ReactElement {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState<boolean>(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const current: ThemeValue =
        mounted && isThemeValue(theme) ? theme : "system"

    const handleClick = (): void => {
        const index = ORDER.indexOf(current)
        const nextTheme = ORDER[(index + 1) % ORDER.length]
        setTheme(nextTheme)
    }

    const Icon = current === "system" ? Laptop : current === "light" ? Sun : Moon
    const label = `Switch theme (currently ${current})`

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={handleClick}
                    aria-label={label}
                    className="h-9 w-9 text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                    <Icon strokeWidth={1.5} className="h-5 w-5" />
                </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="text-xs">
                Switch theme
            </TooltipContent>
        </Tooltip>
    )
}