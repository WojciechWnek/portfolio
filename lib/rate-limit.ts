import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const isConfigured =
  !!(process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL) &&
  !!(process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN);

const ratelimit = isConfigured
  ? new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(3, "10 m"),
    })
  : null;

/**
 * Returns false only when the limit is exceeded. If Upstash is missing or down,
 * the message is let through: losing a real message is worse than some spam.
 */
export const isWithinRateLimit = async (identifier: string) => {
  if (!ratelimit) {
    console.warn("Rate limiting is disabled: missing Upstash environment variables");
    return true;
  }

  try {
    const { success } = await ratelimit.limit(identifier);
    return success;
  } catch (error) {
    console.error("Rate limit check failed", error);
    return true;
  }
};
