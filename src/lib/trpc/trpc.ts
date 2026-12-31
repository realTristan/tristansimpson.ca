import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { rateLimit, type RateLimitConfig } from "@/lib/redis";

export interface Context {
  req: Request;
}

const t = initTRPC.context<Context>().create({ transformer: superjson });

export const router = t.router;
export const publicProcedure = t.procedure;

export const rateLimitedProcedure = (config: RateLimitConfig) =>
  t.procedure.use(async ({ ctx, next }) => {
    const ip =
      ctx.req.headers.get("x-real-ip") ??
      ctx.req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "anonymous";
    const { success, reset } = await rateLimit(`ratelimit:${ip}`, config);

    if (!success) {
      const seconds = Math.max(1, Math.ceil((reset - Date.now()) / 1000));

      throw new TRPCError({
        code: "TOO_MANY_REQUESTS",
        message: `That's a lot of questions! Try again in ${seconds} seconds.`,
      });
    }

    return next();
  });
