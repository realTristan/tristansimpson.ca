import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import type { TRPCClientErrorLike } from "@trpc/client";
import { MAX_HISTORY, MAX_HISTORY_MESSAGE_LENGTH } from "@/lib/chat";
import { readMessages, saveMessages, type Message } from "@/lib/chat-storage";
import { useTRPC } from "@/lib/trpc/client";
import type { AppRouter } from "@/server/routers/_app";

const CONNECTION_ERROR = "I couldn't connect. Check your internet and try again.";

function createMessage(role: Message["role"], content: string): Message {
  return { id: crypto.randomUUID(), role, content };
}

/** The last few messages, short enough for the server to accept. */
function buildHistory(messages: Message[]) {
  return messages.slice(-MAX_HISTORY).map(({ role, content }) => ({
    role,
    content: content.slice(0, MAX_HISTORY_MESSAGE_LENGTH),
  }));
}

/** Messages that survive a page reload. */
function useStoredMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [restored, setRestored] = useState(false);

  useEffect(() => {
    setMessages(readMessages());
    setRestored(true);
  }, []);

  useEffect(() => {
    if (restored) {
      saveMessages(messages);
    }
  }, [messages, restored]);

  return [messages, setMessages] as const;
}

type ChatError = TRPCClientErrorLike<AppRouter>;

/** Errors from the server are written for visitors. Anything else is a lost connection. */
function describeError(error: ChatError | null) {
  if (!error) {
    return undefined;
  }

  return error.data ? error.message : CONNECTION_ERROR;
}

export function useChat() {
  const trpc = useTRPC();
  const [messages, setMessages] = useStoredMessages();

  const addMessage = (role: Message["role"], content: string) => {
    setMessages((previous) => [...previous, createMessage(role, content)]);
  };

  const reply = useMutation(
    trpc.chat.send.mutationOptions({
      onSuccess: ({ content }) => addMessage("assistant", content),
    }),
  );

  const send = (content: string) => {
    if (reply.isPending) {
      return;
    }

    addMessage("user", content);
    reply.mutate({ content, history: buildHistory(messages) });
  };

  const retry = () => {
    if (reply.variables) {
      reply.mutate(reply.variables);
    }
  };

  const clear = () => {
    setMessages([]);
    reply.reset();
  };

  return {
    messages,
    send,
    retry,
    clear,
    isLoading: reply.isPending,
    error: describeError(reply.error),
  };
}
