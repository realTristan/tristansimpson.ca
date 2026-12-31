import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { getClientNetwork } from "@/lib/client-address";
import { rateLimit, type RateLimitConfig } from "@/lib/redis";

export interface Context {
  req: Request;
}

interface Limits {
  perVisitor: RateLimitConfig;
  /** Caps what all visitors together can cost. */
  total: RateLimitConfig;
}

const t = initTRPC.context<Context>().create({ transformer: superjson });

export const router = t.router;

function tooManyRequests(message: string) {
  return new TRPCError({ code: "TOO_MANY_REQUESTS", message });
}

async function limitVisitor(headers: Headers, config: RateLimitConfig) {
  const { success, reset } = await rateLimit(
    `ratelimit:${getClientNetwork(headers)}`,
    config,
  );

  if (!success) {
    const seconds = Math.max(1, Math.ceil((reset - Date.now()) / 1000));

    throw tooManyRequests(`That's a lot of questions! Try again in ${seconds} seconds.`);
  }
}

async function limitTotal(config: RateLimitConfig) {
  const { success } = await rateLimit("ratelimit:total", config);

  if (!success) {
    throw tooManyRequests(
      "I've answered a lot of questions today. Try again tomorrow, or email me instead.",
    );
  }
}

export const rateLimitedProcedure = ({ perVisitor, total }: Limits) =>
  t.procedure.use(async ({ ctx, next }) => {
    await limitVisitor(ctx.req.headers, perVisitor);
    await limitTotal(total);

    return next();
  });
