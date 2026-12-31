import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { MAX_HISTORY, MAX_HISTORY_MESSAGE_LENGTH } from "@/lib/chat";
import {
  readMessages,
  saveMessages,
  watchMessages,
  type Message,
} from "@/lib/chat-storage";
import { useTRPC } from "@/lib/trpc/client";
import { describeError } from "@/lib/trpc/describe-error";

const UNANSWERED = "I didn't get to answer that one.";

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
    const restore = () => setMessages(readMessages());

    restore();
    setRestored(true);

    return watchMessages(restore);
  }, []);

  useEffect(() => {
    if (restored) {
      saveMessages(messages);
    }
  }, [messages, restored]);

  return [messages, setMessages] as const;
}

export function useChat() {
  const trpc = useTRPC();
  const [messages, setMessages] = useStoredMessages();

  const addMessage = (role: Message["role"], content: string) => {
    setMessages((previous) => [...previous, createMessage(role, content)]);
  };

  const reply = useMutation(
    trpc.chat.send.mutationOptions({
      // By default this waits until the device is back online, without saying so
      networkMode: "always",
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

  // This also covers a reload, or leaving the page before the reply arrived
  const lastMessage = messages.at(-1);
  const isUnanswered = lastMessage?.role === "user" && !reply.isPending;

  const retry = () => {
    if (isUnanswered) {
      const history = buildHistory(messages.slice(0, -1));
      reply.mutate({ content: lastMessage.content, history });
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
    error: isUnanswered ? describeError(reply.error, UNANSWERED) : undefined,
  };
}
