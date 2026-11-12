// lib/booking/links.ts
// Pure URL builders — safe to import from client and server.

type IcsLinkInput = {
  start: string
  end: string
  meetLink?: string | null
  name?: string | null
}

type ConfirmedLinkInput = IcsLinkInput & { timeZone: string }

export function buildIcsPath(input: IcsLinkInput): string {
  const params = new URLSearchParams({ start: input.start, end: input.end })
  if (input.meetLink) params.set("meet", input.meetLink)
  if (input.name) params.set("name", input.name)
  return `/api/book/ics?${params.toString()}`
}

export function buildConfirmedPath(input: ConfirmedLinkInput): string {
  const params = new URLSearchParams({ start: input.start, end: input.end, tz: input.timeZone })
  if (input.meetLink) params.set("meet", input.meetLink)
  if (input.name) params.set("name", input.name)
  return `/book/confirmed?${params.toString()}`
}