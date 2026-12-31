import { Redis } from "@upstash/redis";

export interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
}

export interface RateLimitResult {
  success: boolean;
  reset: number;
}

const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = process.env;
const redis = url && token ? new Redis({ url, token }) : null;

// Used when Redis is missing or down, so the limit never disappears entirely.
// It is per server instance, so Redis is still the stricter option.
const local = new Map<string, number>();

function countLocally(key: string, windowId: number): number {
  for (const k of local.keys()) {
    if (!k.endsWith(`:${windowId}`)) local.delete(k);
  }
  const count = (local.get(key) ?? 0) + 1;
  local.set(key, count);
  return count;
}

export async function rateLimit(
  key: string,
  { maxRequests, windowMs }: RateLimitConfig,
): Promise<RateLimitResult> {
  const windowId = Math.floor(Date.now() / windowMs);
  const windowKey = `${key}:${windowId}`;
  let count: number;

  try {
    if (!redis) throw new Error("Redis is not configured");
    [count] = await redis
      .pipeline()
      .incr(windowKey)
      .pexpire(windowKey, windowMs)
      .exec<[number, number]>();
  } catch (error) {
    if (redis) console.error("[rate-limit] Redis failed, counting locally:", error);
    count = countLocally(windowKey, windowId);
  }

  return { success: count <= maxRequests, reset: (windowId + 1) * windowMs };
}
