// components/booking/useBrowserTimeZone.ts
"use client"

import { useSyncExternalStore } from "react"

function subscribe(): () => void {
  return () => {}
}

function getSnapshot(): string | null {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"
  } catch {
    return "UTC"
  }
}

function getServerSnapshot(): string | null {
  return null
}

/** Browser IANA timezone. null during SSR, so markup never mismatches on hydration. */
export function useBrowserTimeZone(): string | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}