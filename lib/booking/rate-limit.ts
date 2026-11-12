// lib/booking/rate-limit.ts
// Simple in-memory per-IP limiter (resets on cold start — fine for this traffic level).

export function createRateLimiter(limit: number, windowMs: number): (key: string) => boolean {
  const hits = new Map<string, number[]>()

  return (key: string): boolean => {
    const now = Date.now()
    if (hits.size > 5000) hits.clear()
    const recent = (hits.get(key) ?? []).filter((time) => time > now - windowMs)
    recent.push(now)
    hits.set(key, recent)
    return recent.length > limit
  }
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown"
  return request.headers.get("x-real-ip") ?? "unknown"
}