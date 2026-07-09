/**
 * Simple in-memory rate limiter.
 *
 * Works for single-server deployments and development. For multi-instance
 * production deployments (Vercel, AWS ECS, etc.), replace with a shared store:
 * - Upstash Redis: @upstash/ratelimit
 * - Database-backed: store counters in PostgreSQL
 *
 * Current implementation is sufficient for an MVP running on a single server.
 */
const store = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, limit: number = 10, windowMs: number = 60000): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }

  entry.count++;
  if (entry.count > limit) {
    return { allowed: false, remaining: 0 };
  }

  return { allowed: true, remaining: limit - entry.count };
}

// Clean up stale entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of store) {
    if (now > entry.resetAt) store.delete(key);
  }
}, 5 * 60 * 1000);
