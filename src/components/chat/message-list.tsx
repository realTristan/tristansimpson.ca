import { useEffect, useRef } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Message } from "@/lib/chat-storage";
import { cn } from "@/lib/utils";

const DOT_DELAYS = [0, 0.2, 0.4];

const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! Ask me about my work, projects like Hermes and Versa, or anything technical.",
};

const SUGGESTIONS = [
  "Where do you work right now?",
  "How does Hermes search so fast?",
  "Why did you rewrite Versa in Rust?",
];

// Loading an image would tell its host who is reading
const BLOCKED_ELEMENTS = ["img"];

const markdownComponents: Components = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
};

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "max-w-[90%] rounded-lg p-4 leading-relaxed break-words sm:max-w-[80%] [&_a]:text-blue-400 [&_a]:underline [&_li]:ml-5 [&_ol]:list-decimal [&_pre]:overflow-x-auto [&_pre]:text-sm [&_ul]:list-disc [&>*+*]:mt-3",
        isUser ? "ml-auto bg-blue-500/20 text-white" : "bg-white/5 text-gray-200",
      )}
    >
      {isUser ? (
        <p>{message.content}</p>
      ) : (
        <ReactMarkdown
          components={markdownComponents}
          disallowedElements={BLOCKED_ELEMENTS}
        >
          {message.content}
        </ReactMarkdown>
      )}
    </div>
  );
}

interface SuggestionsProps {
  disabled: boolean;
  onSelect: (text: string) => void;
}

function Suggestions({ disabled, onSelect }: SuggestionsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {SUGGESTIONS.map((text) => (
        <button
          key={text}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(text)}
          className="min-h-11 rounded-lg border border-white/10 px-4 py-2 text-left text-sm text-gray-200 transition-colors hover:border-blue-500 hover:text-blue-400 disabled:pointer-events-none disabled:opacity-50"
        >
          {text}
        </button>
      ))}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div
      role="status"
      aria-label="Writing a reply"
      className="flex w-fit items-center gap-2 rounded-lg bg-white/5 p-4"
    >
      {DOT_DELAYS.map((delay) => (
        <span
          key={delay}
          className="size-2 animate-bounce rounded-full bg-blue-500"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  );
}

function ErrorMessage({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="flex w-fit max-w-[90%] flex-col items-start gap-2 rounded-lg bg-red-500/20 p-4 text-red-200"
    >
      <p>{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="min-h-11 text-sm underline underline-offset-4 transition-colors hover:text-white"
      >
        Try again
      </button>
    </div>
  );
}

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
  error?: string;
  onSuggestion: (text: string) => void;
  onRetry: () => void;
}

export function MessageList({
  messages,
  isLoading,
  error,
  onSuggestion,
  onRetry,
}: MessageListProps) {
  const endRef = useRef<HTMLDivElement>(null);
  const isEmpty = messages.length === 0;

  useEffect(() => {
    if (isEmpty) {
      return;
    }

    const viewport = endRef.current?.closest("[data-radix-scroll-area-viewport]");
    viewport?.scrollTo({ top: viewport.scrollHeight });
  }, [messages, isEmpty, isLoading, error]);

  return (
    <ScrollArea className="h-[min(500px,55svh)] w-full">
      <div role="log" aria-live="polite" className="flex flex-col gap-4 p-4">
        {[WELCOME, ...messages].map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isEmpty && <Suggestions disabled={isLoading} onSelect={onSuggestion} />}
        {isLoading && <TypingIndicator />}
        {error && <ErrorMessage message={error} onRetry={onRetry} />}

        <div ref={endRef} />
      </div>
    </ScrollArea>
  );
}
