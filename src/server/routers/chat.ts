import { TRPCError } from "@trpc/server";
import { chatInput } from "@/lib/chat";
import { generateResponse } from "@/lib/gemini";
import { rateLimitedProcedure, router } from "@/lib/trpc/trpc";

const MINUTE_MS = 60_000;
const DAY_MS = 24 * 60 * MINUTE_MS;

const LIMITS = {
  perVisitor: { maxRequests: 10, windowMs: MINUTE_MS },
  total: { maxRequests: 1000, windowMs: DAY_MS },
};

export const chatRouter = router({
  send: rateLimitedProcedure(LIMITS)
    .input(chatInput)
    .mutation(async ({ input }) => {
      try {
        return { content: await generateResponse(input) };
      } catch (error) {
        // Details stay in the server log. Visitors get a message they can act on.
        console.error("[chat] Error generating response:", error);

        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "I couldn't answer that right now. Try again, or email me instead.",
        });
      }
    }),
});
