"use client";

import { MessageForm } from "@/components/chat/message-form";
import { MessageList } from "@/components/chat/message-list";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";
import { useChat } from "@/hooks/use-chat";

export default function ChatPage() {
  const { messages, send, clear, isLoading, error } = useChat();

  return (
    <PageShell>
      <PageHeader
        title="Ask me"
        facts={["Chat with an AI version of me about my work and projects"]}
      />

      <section
        aria-label="Chat"
        className="bg-background/60 w-full overflow-hidden rounded-xl border border-white/10 shadow-xl"
      >
        <MessageList
          messages={messages}
          isLoading={isLoading}
          error={error}
          onSuggestion={send}
        />
        <MessageForm disabled={isLoading} onSend={send} />
      </section>

      {messages.length > 0 && (
        <button
          type="button"
          onClick={clear}
          disabled={isLoading}
          className="mt-2 min-h-11 px-4 text-sm text-gray-400 transition-colors hover:text-white"
        >
          Clear chat
        </button>
      )}
    </PageShell>
  );
}
