import { GoogleGenAI } from "@google/genai";
import type { ChatInput } from "@/lib/chat";
import { persona } from "@/lib/persona";

// "latest" follows Google's current Flash model, so a retired version can't break the chat.
const DEFAULT_MODEL = "gemini-flash-latest";
const API_VERSION = "v1beta";

const REPLY_SETTINGS = {
  temperature: 0.7,
  topK: 40,
  topP: 0.95,
  maxOutputTokens: 1024,
};

function createClient() {
  const apiKey = process.env.GOOGLE_API_KEY;

  if (!apiKey) {
    throw new Error("Missing GOOGLE_API_KEY environment variable");
  }

  return new GoogleGenAI({ apiKey, httpOptions: { apiVersion: API_VERSION } });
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

export async function generateResponse({ content, history }: ChatInput): Promise<string> {
  const client = createClient();
  const messages = [...startWithUser(history), { role: "user" as const, content }];

  const result = await client.models.generateContent({
    model: process.env.GEMINI_MODEL || DEFAULT_MODEL,
    contents: messages.map(toGeminiMessage),
    config: { systemInstruction: persona, ...REPLY_SETTINGS },
  });

  const text = result.text?.trim();

  if (!text) {
    throw new Error("Gemini returned an empty response");
  }

  return text;
}
