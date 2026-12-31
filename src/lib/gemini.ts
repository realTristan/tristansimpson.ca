import { FinishReason, GoogleGenAI, type GenerateContentResponse } from "@google/genai";
import type { ChatInput } from "@/lib/chat";
import { persona } from "@/lib/persona";

// "latest" follows Google's current Flash model, so a retired version can't break the chat.
const DEFAULT_MODEL = "gemini-flash-latest";
const API_VERSION = "v1beta";
const TIMEOUT_MS = 25_000;

const DECLINED =
  "I'd rather not get into that one. Ask me about my work or projects instead!";

const REPLY_SETTINGS = {
  temperature: 0.7,
  topK: 40,
  topP: 0.95,
  // Includes what the model thinks before it answers. The persona keeps replies short
  maxOutputTokens: 4096,
};

function createClient() {
  const apiKey = process.env.GOOGLE_API_KEY;

  if (!apiKey) {
    throw new Error("Missing GOOGLE_API_KEY environment variable");
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: { apiVersion: API_VERSION, timeout: TIMEOUT_MS },
  });
}

/** Gemini requires the conversation to open with a user message. */
function startWithUser(history: ChatInput["history"]) {
  const firstUserMessage = history.findIndex(({ role }) => role === "user");

  return firstUserMessage === -1 ? [] : history.slice(firstUserMessage);
}

function toGeminiMessage({ role, content }: ChatInput["history"][number]) {
  return {
    role: role === "assistant" ? "model" : "user",
    parts: [{ text: content }],
  };
}

/** Asking again wouldn't help with these. */
function wasDeclined({ candidates, promptFeedback }: GenerateContentResponse) {
  const reason = candidates?.[0]?.finishReason;

  return (
    Boolean(promptFeedback?.blockReason) ||
    reason === FinishReason.SAFETY ||
    reason === FinishReason.PROHIBITED_CONTENT ||
    reason === FinishReason.BLOCKLIST
  );
}

function readReply(response: GenerateContentResponse) {
  if (wasDeclined(response)) {
    return DECLINED;
  }

  const text = response.text?.trim();

  if (!text) {
    throw new Error("Gemini returned an empty response");
  }

  const wasCutOff = response.candidates?.[0]?.finishReason === FinishReason.MAX_TOKENS;

  return wasCutOff ? `${text}...` : text;
}

export async function generateResponse({ content, history }: ChatInput): Promise<string> {
  const client = createClient();
  const messages = [...startWithUser(history), { role: "user" as const, content }];

  const response = await client.models.generateContent({
    model: process.env.GEMINI_MODEL || DEFAULT_MODEL,
    contents: messages.map(toGeminiMessage),
    config: { systemInstruction: persona, ...REPLY_SETTINGS },
  });

  return readReply(response);
}
