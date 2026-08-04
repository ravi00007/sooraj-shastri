/**
 * In-memory sliding-window rate limiter. Good enough for a single-instance,
 * low-traffic marketing site. It is NOT safe across multiple server
 * instances/serverless invocations (each gets its own memory) and resets on
 * every deploy/restart. If this app moves to a multi-instance or serverless
 * platform under real traffic, swap this for Upstash Redis + @upstash/ratelimit.
 */

const WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const MAX_REQUESTS = 5

const attemptsByKey = new Map<string, number[]>()

export function isRateLimited(key: string): boolean {
  const now = Date.now()
  const attempts = (attemptsByKey.get(key) ?? []).filter(
    (timestamp) => now - timestamp < WINDOW_MS
  )

  if (attempts.length >= MAX_REQUESTS) {
    attemptsByKey.set(key, attempts)
    return true
  }

  attempts.push(now)
  attemptsByKey.set(key, attempts)
  return false
}
