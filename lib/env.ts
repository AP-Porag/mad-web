// lib/env.ts
export function isConfigured(
    ...vars: ReadonlyArray<string | undefined | null>
): boolean {
    return vars.every(
        (v): v is string =>
            typeof v === "string" && v.trim().length > 0,
    )
}

export function getEnv(name: string, fallback?: string): string | undefined {
    const value = process.env[name]
    if (value === undefined || value.trim() === "") {
        return fallback
    }
    return value
}

export function requireEnv(name: string): string {
    const value = process.env[name]
    if (value === undefined || value.trim() === "") {
        throw new Error(`Missing required environment variable: ${name}`)
    }
    return value
}
