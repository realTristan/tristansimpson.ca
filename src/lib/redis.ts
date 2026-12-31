import { Redis } from "@upstash/redis";

export interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
}

export interface RateLimitResult {
  success: boolean;
  reset: number;
}

interface LocalCount {
  count: number;
  expires: number;
}

const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = process.env;
// Without retries, because counting locally beats making the visitor wait
const redis = url && token ? new Redis({ url, token, retry: false }) : null;

// Used when Redis is missing or down, so the limit never disappears entirely.
// It is per server instance, so Redis is still the stricter option.
const localCounts = new Map<string, LocalCount>();

function removeExpiredCounts() {
  const now = Date.now();

  for (const [key, { expires }] of localCounts) {
    if (expires <= now) {
      localCounts.delete(key);
    }
  }
}

function countLocally(key: string, windowMs: number): number {
  removeExpiredCounts();

  const current = localCounts.get(key);
  const count = (current?.count ?? 0) + 1;
  const expires = current?.expires ?? Date.now() + windowMs;

  localCounts.set(key, { count, expires });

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

async function countRequest(key: string, windowMs: number) {
  if (!redis) {
    return countLocally(key, windowMs);
  }

  try {
    return await countInRedis(redis, key, windowMs);
  } catch (error) {
    console.error("[rate-limit] Redis failed, counting locally:", error);

    return countLocally(key, windowMs);
  }
}

export async function rateLimit(
  key: string,
  { maxRequests, windowMs }: RateLimitConfig,
): Promise<RateLimitResult> {
  const windowId = Math.floor(Date.now() / windowMs);
  const count = await countRequest(`${key}:${windowId}`, windowMs);

  return {
    success: count <= maxRequests,
    reset: (windowId + 1) * windowMs,
  };
}
