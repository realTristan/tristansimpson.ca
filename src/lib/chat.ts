import * as z from "zod";

export const MAX_MESSAGE_LENGTH = 500;
export const MAX_HISTORY = 8;
export const MAX_HISTORY_MESSAGE_LENGTH = 4000;

export const messageContent = z
  .string()
  .trim()
  .min(1, "Type a message first")
  .max(MAX_MESSAGE_LENGTH, `Keep it under ${MAX_MESSAGE_LENGTH} characters`);

export const chatInput = z.object({
  content: messageContent,
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(MAX_HISTORY_MESSAGE_LENGTH),
      }),
    )
    .max(MAX_HISTORY)
    .default([]),
});

export type ChatInput = z.infer<typeof chatInput>;
