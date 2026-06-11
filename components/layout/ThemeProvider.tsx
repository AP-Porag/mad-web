// // components/layout/ThemeProvider.tsx
// "use client"

// import * as React from "react"

// type Theme = "light" | "dark" | "system"

// type ThemeContextValue = {
//   theme: Theme
//   resolvedTheme: "light" | "dark"
//   setTheme: (theme: Theme) => void
// }

// const ThemeContext = React.createContext<ThemeContextValue | null>(null)

// function getSystemTheme(): "light" | "dark" {
//   return window.matchMedia("(prefers-color-scheme: dark)").matches
//     ? "dark"
//     : "light"
// }

// function applyTheme(resolved: "light" | "dark"): void {
//   const root = document.documentElement
//   root.classList.add("[&_*]:!transition-none")
//   root.classList.toggle("dark", resolved === "dark")
//   root.style.colorScheme = resolved
//   // Force reflow, then re-enable transitions (disableTransitionOnChange behavior)
//   void root.offsetHeight
//   root.classList.remove("[&_*]:!transition-none")
// }

// export function ThemeProvider({
//   children,
// }: {
//   children: React.ReactNode
// }): React.JSX.Element {
//   const [theme, setThemeState] = React.useState<Theme>("system")
//   const [resolvedTheme, setResolvedTheme] = React.useState<"light" | "dark">("light")

//   React.useEffect(() => {
//     const stored = localStorage.getItem("theme")
//     const initial: Theme =
//       stored === "light" || stored === "dark" ? stored : "system"
//     setThemeState(initial)
//     setResolvedTheme(initial === "system" ? getSystemTheme() : initial)
//   }, [])

//   React.useEffect(() => {
//     const media = window.matchMedia("(prefers-color-scheme: dark)")
//     const onChange = (): void => {
//       if (theme === "system") {
//         const next = getSystemTheme()
//         setResolvedTheme(next)
//         applyTheme(next)
//       }
//     }
//     media.addEventListener("change", onChange)
//     return () => media.removeEventListener("change", onChange)
//   }, [theme])

//   const setTheme = React.useCallback((next: Theme): void => {
//     setThemeState(next)
//     if (next === "system") {
//       localStorage.removeItem("theme")
//       const resolved = getSystemTheme()
//       setResolvedTheme(resolved)
//       applyTheme(resolved)
//     } else {
//       localStorage.setItem("theme", next)
//       setResolvedTheme(next)
//       applyTheme(next)
//     }
//   }, [])

//   const value = React.useMemo(
//     () => ({ theme, resolvedTheme, setTheme }),
//     [theme, resolvedTheme, setTheme],
//   )

//   return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
// }

// export function useTheme(): ThemeContextValue {
//   const ctx = React.useContext(ThemeContext)
//   if (!ctx) throw new Error("useTheme must be used within ThemeProvider")
//   return ctx
// }
// components/layout/ThemeProvider.tsx
"use client"

import * as React from "react"

type Theme = "light" | "dark" | "system"

type ThemeContextValue = {
    theme: Theme
    resolvedTheme: "light" | "dark"
    setTheme: (theme: Theme) => void
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null)

function getSystemTheme(): "light" | "dark" {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
}

function applyTheme(resolved: "light" | "dark"): void {
    const root = document.documentElement
    root.classList.add("[&_*]:!transition-none")
    root.classList.toggle("dark", resolved === "dark")
    root.style.colorScheme = resolved
    // Force reflow, then re-enable transitions (disableTransitionOnChange behavior)
    void root.offsetHeight
    root.classList.remove("[&_*]:!transition-none")
}

export function ThemeProvider({
    children,
}: {
    children: React.ReactNode
}): React.JSX.Element {
    const [theme, setThemeState] = React.useState<Theme>("system")
    const [resolvedTheme, setResolvedTheme] = React.useState<"light" | "dark">("light")

    React.useEffect(() => {
        const stored = localStorage.getItem("theme")
        const initial: Theme =
            stored === "light" || stored === "dark" ? stored : "system"
        setThemeState(initial)
        setResolvedTheme(initial === "system" ? getSystemTheme() : initial)
    }, [])

    React.useEffect(() => {
        const media = window.matchMedia("(prefers-color-scheme: dark)")
        const onChange = (): void => {
            if (theme === "system") {
                const next = getSystemTheme()
                setResolvedTheme(next)
                applyTheme(next)
            }
        }
        media.addEventListener("change", onChange)
        return () => media.removeEventListener("change", onChange)
    }, [theme])

    const setTheme = React.useCallback((next: Theme): void => {
        setThemeState(next)
        if (next === "system") {
            localStorage.removeItem("theme")
            const resolved = getSystemTheme()
            setResolvedTheme(resolved)
            applyTheme(resolved)
        } else {
            localStorage.setItem("theme", next)
            setResolvedTheme(next)
            applyTheme(next)
        }
    }, [])

    const value = React.useMemo(
        () => ({ theme, resolvedTheme, setTheme }),
        [theme, resolvedTheme, setTheme],
    )

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
    const ctx = React.useContext(ThemeContext)
    if (!ctx) throw new Error("useTheme must be used within ThemeProvider")
    return ctx
}