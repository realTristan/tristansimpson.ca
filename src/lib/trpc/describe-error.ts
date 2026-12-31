import { TRPCClientError, type TRPCClientErrorLike } from "@trpc/client";
import type { AppRouter } from "@/server/routers/_app";

const CONNECTION_ERROR = "I couldn't connect. Check your internet and try again.";
const SERVER_ERROR = "Something went wrong on my side. Try again in a bit.";

/** The host answers with a web page when the server is down, which can't be read as JSON. */
function isUnreadableResponse(error: unknown) {
  return error instanceof TRPCClientError && error.cause instanceof SyntaxError;
}

/** Our own errors are written for visitors. The rest come from the host, or no connection. */
export function describeError(
  error: TRPCClientErrorLike<AppRouter> | null,
  fallback: string,
) {
  if (!error) {
    return fallback;
  }

  if (error.data) {
    return error.message;
  }

  return isUnreadableResponse(error) ? SERVER_ERROR : CONNECTION_ERROR;
}
