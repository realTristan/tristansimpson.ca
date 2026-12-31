"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";
import ReactMarkdown from "react-markdown";
import * as z from "zod";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MAX_HISTORY, messageContent } from "@/lib/chat";
import { useTRPC } from "@/lib/trpc/client";
import { cn } from "@/lib/utils";

const messageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
});
type Message = z.infer<typeof messageSchema>;

const formSchema = z.object({ content: messageContent });
type FormData = z.infer<typeof formSchema>;

const STORAGE_KEY = "chat-messages";

const welcome: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! Ask me about my work at YNCU, projects like Hermes and Versa, or anything technical.",
};

const suggestions = [
  "What did you build at YNCU?",
  "How does Hermes search so fast?",
  "Why did you rewrite Versa in Rust?",
];

function readStoredMessages(): Message[] {
  try {
    const stored = z
      .array(messageSchema)
      .safeParse(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]"));
    return stored.success ? stored.data : [];
  } catch {
    return [];
  }
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [restored, setRestored] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(formSchema) });

  const trpc = useTRPC();
  const sendMessage = useMutation(
    trpc.chat.send.mutationOptions({
      onSuccess: ({ content }) => {
        addMessage("assistant", content);
      },
    }),
  );

  const isLoading = sendMessage.isPending;

  useEffect(() => {
    setMessages(readStoredMessages());
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Storage can be full or blocked. The chat still works for this visit.
    }
  }, [messages, restored]);

  useEffect(() => {
    if (messages.length === 0) return;
    const viewport = endRef.current?.closest("[data-radix-scroll-area-viewport]");
    viewport?.scrollTo({ top: viewport.scrollHeight });
  }, [messages, isLoading, sendMessage.error]);

  const addMessage = (role: Message["role"], content: string) => {
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role, content }]);
  };

  const send = (content: string) => {
    if (isLoading) return;

    addMessage("user", content);
    reset();
    sendMessage.mutate({
      content,
      history: messages
        .slice(-MAX_HISTORY)
        .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) })),
    });
  };

  const clear = () => {
    setMessages([]);
    sendMessage.reset();
  };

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
        <ScrollArea className="h-[min(500px,55svh)] w-full">
          <div role="log" aria-live="polite" className="flex flex-col gap-4 p-4">
            {[welcome, ...messages].map((message) => (
              <div
                key={message.id}
                className={cn(
                  "max-w-[90%] rounded-lg p-4 leading-relaxed break-words sm:max-w-[80%] [&_a]:text-blue-400 [&_a]:underline [&_li]:ml-5 [&_ol]:list-decimal [&_p+p]:mt-4 [&_ul]:list-disc",
                  message.role === "user"
                    ? "ml-auto bg-blue-500/20 text-white"
                    : "bg-white/5 text-gray-200",
                )}
              >
                <ReactMarkdown>{message.content}</ReactMarkdown>
              </div>
            ))}

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {suggestions.map((text) => (
                  <button
                    key={text}
                    type="button"
                    disabled={isLoading}
                    onClick={() => send(text)}
                    className="min-h-11 rounded-lg border border-white/10 px-4 py-2 text-left text-sm text-gray-200 transition-colors hover:border-blue-500 hover:text-blue-400"
                  >
                    {text}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <div
                role="status"
                aria-label="Writing a reply"
                className="flex w-fit items-center gap-2 rounded-lg bg-white/5 p-4"
              >
                {[0, 0.2, 0.4].map((delay) => (
                  <span
                    key={delay}
                    className="size-2 animate-bounce rounded-full bg-blue-500"
                    style={{ animationDelay: `${delay}s` }}
                  />
                ))}
              </div>
            )}

            {sendMessage.error && (
              <p
                role="alert"
                className="w-fit max-w-[90%] rounded-lg bg-red-500/20 p-4 text-red-200"
              >
                {sendMessage.error.message}
              </p>
            )}
            <div ref={endRef} />
          </div>
        </ScrollArea>

        <form
          onSubmit={handleSubmit(({ content }) => send(content))}
          className="bg-background border-t border-white/10 p-3 sm:p-4"
        >
          <div className="flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <Input
                {...register("content")}
                aria-label="Your message"
                aria-invalid={!!errors.content}
                autoComplete="off"
                placeholder="Ask about my work..."
                className={cn(
                  "h-11 bg-white/5 text-base text-white placeholder:text-gray-400",
                  errors.content && "border-red-500",
                )}
              />
              {errors.content && (
                <p role="alert" className="mt-1 text-xs text-red-400">
                  {errors.content.message}
                </p>
              )}
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              aria-label="Send message"
              className="size-11 bg-blue-600 p-0 text-white hover:bg-blue-500"
            >
              <Send aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </form>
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
