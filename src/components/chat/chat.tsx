"use client";

import { useChat } from "@/hooks/use-chat";
import { MessageForm } from "./message-form";
import { MessageList } from "./message-list";

export function Chat() {
  const { messages, send, retry, clear, isLoading, error } = useChat();
  const hasMessages = messages.length > 0;

  return (
    <>
      <section
        aria-label="Chat"
        className="bg-background/60 w-full overflow-hidden rounded-xl border border-white/10 shadow-xl"
      >
        <MessageList
          messages={messages}
          isLoading={isLoading}
          error={error}
          onSuggestion={send}
          onRetry={retry}
        />
        <MessageForm disabled={isLoading} onSend={send} />
      </section>

      {hasMessages && (
        <button
          type="button"
          onClick={clear}
          disabled={isLoading}
          className="mt-2 min-h-11 px-4 text-sm text-gray-400 transition-colors hover:text-white"
        >
          Clear chat
        </button>
      )}
    </>
  );
}
