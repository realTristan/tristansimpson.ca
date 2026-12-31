import * as z from "zod";

const STORAGE_KEY = "chat-messages";

const messageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
});

export type Message = z.infer<typeof messageSchema>;

export function readMessages(): Message[] {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    const result = z.array(messageSchema).safeParse(stored);

    return result.success ? result.data : [];
  } catch {
    return [];
  }
}

/** Calls onChange when another tab changes the messages. */
export function watchMessages(onChange: () => void) {
  const handleStorage = ({ key }: StorageEvent) => {
    // The key is null when everything was cleared
    if (key === STORAGE_KEY || key === null) {
      onChange();
    }
  };

  window.addEventListener("storage", handleStorage);

  return () => window.removeEventListener("storage", handleStorage);
}

export function saveMessages(messages: Message[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch {
    // Storage can be full or blocked. The chat still works for this visit.
  }
}
