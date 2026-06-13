
// /lib/consent.ts
import { createContext, useContext } from 'react'

export const CONSENT_STORAGE_KEY = 'madbrain_consent_v1'
export const CONSENT_COOKIE_NAME = 'madbrain_consent'
export const CONSENT_VERSION = 1 as const
export const CONSENT_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // one year

export type ConsentPreferences = {
  analytics: boolean
  marketing: boolean
}

export type ConsentState = {
  analytics: boolean
  marketing: boolean
  decided: boolean
  decidedAt: string | null
  version: typeof CONSENT_VERSION
  /**
   * True after the provider has read the persisted value from storage on
   * the client. Used to gate the banner so it never flashes during SSR.
   * Never persisted.
   */
  hydrated: boolean
}

export type ConsentContextValue = {
  state: ConsentState
  accepted: boolean
  acceptAll: () => void
  declineAll: () => void
  save: (prefs: ConsentPreferences) => void
  reset: () => void
}

export const DEFAULT_CONSENT_STATE: ConsentState = {
  analytics: false,
  marketing: false,
  decided: false,
  decidedAt: null,
  version: CONSENT_VERSION,
  hydrated: false,
}

export const ConsentContext = createContext<ConsentContextValue | null>(null)

/**
 * Client-only hook. Must be used inside <ConsentProvider />.
 */
export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext)
  if (!ctx) {
    throw new Error('useConsent must be used within a <ConsentProvider />')
  }
  return ctx
}

type PersistedShape = {
  analytics?: boolean
  marketing?: boolean
  decided?: boolean
  decidedAt?: string | null
  version?: number
}

/** Read consent state from localStorage. Returns null if unavailable. */
export function readConsentFromStorage(): ConsentState | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as PersistedShape
    if (parsed.version !== CONSENT_VERSION) return null
    return {
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      decided: Boolean(parsed.decided),
      decidedAt: typeof parsed.decidedAt === 'string' ? parsed.decidedAt : null,
      version: CONSENT_VERSION,
      hydrated: true,
    }
  } catch {
    return null
  }
}

/** Persist consent to both localStorage and a same-site cookie. */
export function writeConsentToStorage(state: ConsentState): void {
  if (typeof window === 'undefined') return
  try {
    const payload: PersistedShape = {
      analytics: state.analytics,
      marketing: state.marketing,
      decided: state.decided,
      decidedAt: state.decidedAt,
      version: CONSENT_VERSION,
    }
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload))
    const cookieValue = encodeURIComponent(
      JSON.stringify({
        a: state.analytics ? 1 : 0,
        m: state.marketing ? 1 : 0,
        d: state.decided ? 1 : 0,
        v: CONSENT_VERSION,
      })
    )
    document.cookie = `${CONSENT_COOKIE_NAME}=${cookieValue}; path=/; max-age=${CONSENT_COOKIE_MAX_AGE}; SameSite=Lax`
  } catch {
    /* ignore quota / privacy mode failures */
  }
}

/** Clear consent everywhere. Forces the banner to show again. */
export function resetConsent(): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY)
    document.cookie = `${CONSENT_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`
  } catch {
    /* ignore */
  }
}

type ParsedCookieShape = { a?: number; m?: number; d?: number; v?: number }

function parseConsentCookieValue(raw: string | undefined): ParsedCookieShape | null {
  if (!raw) return null
  try {
    const decoded = decodeURIComponent(raw)
    const parsed = JSON.parse(decoded) as ParsedCookieShape
    if (parsed.v !== CONSENT_VERSION) return null
    return parsed
  } catch {
    return null
  }
}

/**
 * Server-side check for analytics consent. Reads the consent cookie via
 * `next/headers`. MUST only be called from Server Components, Server
 * Actions, or Route Handlers — never from the client. Uses a dynamic
 * import so this module stays safe to import from client components too.
 */
export async function hasAnalyticsConsent(): Promise<boolean> {
  try {
    const { cookies } = await import('next/headers')
    const cookieStore = await cookies()
    const cookie = cookieStore.get(CONSENT_COOKIE_NAME)
    const parsed = parseConsentCookieValue(cookie?.value)
    return parsed?.a === 1 && parsed?.d === 1
  } catch {
    return false
  }
}

/** Same shape, but for marketing. */
export async function hasMarketingConsent(): Promise<boolean> {
  try {
    const { cookies } = await import('next/headers')
    const cookieStore = await cookies()
    const cookie = cookieStore.get(CONSENT_COOKIE_NAME)
    const parsed = parseConsentCookieValue(cookie?.value)
    return parsed?.m === 1 && parsed?.d === 1
  } catch {
    return false
  }
}
