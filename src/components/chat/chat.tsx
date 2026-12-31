"use client";

import { useRef } from "react";
import { useChat } from "@/hooks/use-chat";
import { MessageForm } from "./message-form";
import { MessageList } from "./message-list";

export function Chat() {
  const { messages, send, retry, clear, isLoading, error } = useChat();
  const chatRef = useRef<HTMLElement>(null);
  const hasMessages = messages.length > 0;

  // The pressed button disappears, so keyboard users would start over at the top.
  // Focusing the input instead would open the keyboard on phones
  const keepFocus = () => chatRef.current?.focus({ preventScroll: true });

  const sendSuggestion = (text: string) => {
    send(text);
    keepFocus();
  };

  const clearChat = () => {
    clear();
    keepFocus();
  };

  return (
    <>
      <section
        ref={chatRef}
        tabIndex={-1}
        aria-label="Chat"
        className="bg-background/60 w-full overflow-hidden rounded-xl border border-white/10 shadow-xl outline-none"
      >
        <MessageList
          messages={messages}
          isLoading={isLoading}
          error={error}
          onSuggestion={sendSuggestion}
          onRetry={retry}
        />
        <MessageForm disabled={isLoading} onSend={send} />
      </section>

      {hasMessages && (
        <button
          type="button"
          onClick={clearChat}
          disabled={isLoading}
          className="mt-2 min-h-11 px-4 text-sm text-gray-400 transition-colors hover:text-white disabled:pointer-events-none disabled:opacity-50"
        >
          Clear chat
        </button>
      )}
    </>
  );
}
