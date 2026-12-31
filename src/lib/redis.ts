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
const localCounts = new Map<string, number>();

function removeOldCounts(windowId: number) {
  for (const key of localCounts.keys()) {
    if (!key.endsWith(`:${windowId}`)) {
      localCounts.delete(key);
    }
  }
}

function countLocally(key: string, windowId: number): number {
  removeOldCounts(windowId);

  const count = (localCounts.get(key) ?? 0) + 1;
  localCounts.set(key, count);

  return count;
}

async function countInRedis(client: Redis, key: string, windowMs: number) {
  const [count] = await client
    .pipeline()
    .incr(key)
    .pexpire(key, windowMs)
    .exec<[number, number]>();

  return count;
}

async function countRequest(key: string, windowId: number, windowMs: number) {
  if (!redis) {
    return countLocally(key, windowId);
  }

  try {
    return await countInRedis(redis, key, windowMs);
  } catch (error) {
    console.error("[rate-limit] Redis failed, counting locally:", error);

    return countLocally(key, windowId);
  }
}

export async function rateLimit(
  key: string,
  { maxRequests, windowMs }: RateLimitConfig,
): Promise<RateLimitResult> {
  const windowId = Math.floor(Date.now() / windowMs);
  const count = await countRequest(`${key}:${windowId}`, windowId, windowMs);

  return {
    success: count <= maxRequests,
    reset: (windowId + 1) * windowMs,
  };
}
