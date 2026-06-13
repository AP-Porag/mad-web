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
// "use client"
//
// import * as React from "react"
//
// type Theme = "light" | "dark" | "system"
//
// type ThemeContextValue = {
//     theme: Theme
//     resolvedTheme: "light" | "dark"
//     setTheme: (theme: Theme) => void
// }
//
// const ThemeContext = React.createContext<ThemeContextValue | null>(null)
//
// function getSystemTheme(): "light" | "dark" {
//     return window.matchMedia("(prefers-color-scheme: dark)").matches
//         ? "dark"
//         : "light"
// }
//
// function applyTheme(resolved: "light" | "dark"): void {
//     const root = document.documentElement
//     root.classList.add("[&_*]:!transition-none")
//     root.classList.toggle("dark", resolved === "dark")
//     root.style.colorScheme = resolved
//     // Force reflow, then re-enable transitions (disableTransitionOnChange behavior)
//     void root.offsetHeight
//     root.classList.remove("[&_*]:!transition-none")
// }
//
// export function ThemeProvider({
//     children,
// }: {
//     children: React.ReactNode
// }): React.JSX.Element {
//     const [theme, setThemeState] = React.useState<Theme>("system")
//     const [resolvedTheme, setResolvedTheme] = React.useState<"light" | "dark">("light")
//
//     React.useEffect(() => {
//         const stored = localStorage.getItem("theme")
//         const initial: Theme =
//             stored === "light" || stored === "dark" ? stored : "system"
//         setThemeState(initial)
//         setResolvedTheme(initial === "system" ? getSystemTheme() : initial)
//     }, [])
//
//     React.useEffect(() => {
//         const media = window.matchMedia("(prefers-color-scheme: dark)")
//         const onChange = (): void => {
//             if (theme === "system") {
//                 const next = getSystemTheme()
//                 setResolvedTheme(next)
//                 applyTheme(next)
//             }
//         }
//         media.addEventListener("change", onChange)
//         return () => media.removeEventListener("change", onChange)
//     }, [theme])
//
//     const setTheme = React.useCallback((next: Theme): void => {
//         setThemeState(next)
//         if (next === "system") {
//             localStorage.removeItem("theme")
//             const resolved = getSystemTheme()
//             setResolvedTheme(resolved)
//             applyTheme(resolved)
//         } else {
//             localStorage.setItem("theme", next)
//             setResolvedTheme(next)
//             applyTheme(next)
//         }
//     }, [])
//
//     const value = React.useMemo(
//         () => ({ theme, resolvedTheme, setTheme }),
//         [theme, resolvedTheme, setTheme],
//     )
//
//     return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
// }
//
// export function useTheme(): ThemeContextValue {
//     const ctx = React.useContext(ThemeContext)
//     if (!ctx) throw new Error("useTheme must be used within ThemeProvider")
//     return ctx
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

export function ThemeProvider({
                                  children,
                                  attribute = "class",
                                  defaultTheme = "system",
                                  enableSystem = true,
                                  disableTransitionOnChange = false,
                              }: {
    children: React.ReactNode
    attribute?: string
    defaultTheme?: Theme
    enableSystem?: boolean
    disableTransitionOnChange?: boolean
}): React.JSX.Element {
    const [theme, setThemeState] = React.useState<Theme>(defaultTheme)
    const [resolvedTheme, setResolvedTheme] = React.useState<"light" | "dark">("light")

    // Apply theme to document element
    const applyTheme = React.useCallback((resolved: "light" | "dark") => {
        const root = document.documentElement

        if (disableTransitionOnChange) {
            root.classList.add("[&_*]:!transition-none")
        }

        if (attribute === "class") {
            // Toggle dark class
            root.classList.toggle("dark", resolved === "dark")
        } else if (attribute === "data-theme") {
            // Use data attribute
            root.setAttribute("data-theme", resolved)
        }

        root.style.colorScheme = resolved

        if (disableTransitionOnChange) {
            void root.offsetHeight // Force reflow
            root.classList.remove("[&_*]:!transition-none")
        }
    }, [attribute, disableTransitionOnChange])

    React.useEffect(() => {
        const stored = localStorage.getItem("theme")
        const initial: Theme =
            stored === "light" || stored === "dark" ? stored : defaultTheme
        setThemeState(initial)
        const resolved = initial === "system" ? getSystemTheme() : initial
        setResolvedTheme(resolved)
        applyTheme(resolved)
    }, [defaultTheme, applyTheme])

    React.useEffect(() => {
        if (!enableSystem) return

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
    }, [theme, enableSystem, applyTheme])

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
    }, [applyTheme])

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
