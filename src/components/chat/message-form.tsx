import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Tooltip } from "@/components/ui/tooltip";
import { messageContent } from "@/lib/chat";
import { cn } from "@/lib/utils";

const formSchema = z.object({ content: messageContent });

const ERROR_ID = "message-error";

type FormValues = z.infer<typeof formSchema>;

interface MessageFormProps {
  disabled: boolean;
  onSend: (content: string) => void;
}

export function MessageForm({ disabled, onSend }: MessageFormProps) {
  const { register, handleSubmit, reset, formState } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const error = formState.errors.content;

  const submit = ({ content }: FormValues) => {
    if (disabled) {
      return;
    }

    onSend(content);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="bg-background p-3 sm:p-4">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <input
            {...register("content")}
            aria-label="Your message"
            aria-invalid={!!error}
            aria-describedby={error && ERROR_ID}
            autoComplete="off"
            placeholder="Ask about my work..."
            className={cn(
              "flex h-11 w-full rounded-md border bg-white/5 px-3 py-2 text-base text-white placeholder:text-gray-400 md:text-sm",
              error && "border-red-500",
            )}
          />
          {error && (
            <p id={ERROR_ID} role="alert" className="mt-1 text-xs text-red-400">
              {error.message}
            </p>
          )}
        </div>

        <Tooltip label="Send message">
          <button
            type="submit"
            aria-disabled={disabled}
            aria-label="Send message"
            className="inline-flex size-11 items-center justify-center rounded-md bg-blue-600 text-white transition-colors hover:bg-blue-500 aria-disabled:pointer-events-none aria-disabled:opacity-50"
          >
            <Send aria-hidden="true" className="size-4" />
          </button>
        </Tooltip>
      </div>
    </form>
  );
}
