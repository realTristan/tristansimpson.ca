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

  /** Another tab can clear the chat, ask something or get this reply first. */
  const addReply = (content: string, question: string) => {
    setMessages((previous) => {
      const index = previous.findLastIndex(
        (message) => message.role === "user" && message.content === question,
      );
      const isWaiting = index !== -1 && previous[index + 1]?.role !== "assistant";

      return isWaiting
        ? previous.toSpliced(index + 1, 0, createMessage("assistant", content))
        : previous;
    });
  };

  const reply = useMutation(
    trpc.chat.send.mutationOptions({
      // By default this waits until the device is back online, without saying so
      networkMode: "always",
      onSuccess: ({ content }, question) => addReply(content, question.content),
    }),
  );

  const send = (content: string) => {
    if (reply.isPending) {
      return;
    }

    setMessages((previous) => [...previous, createMessage("user", content)]);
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
