import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { messageContent } from "@/lib/chat";
import { cn } from "@/lib/utils";

const formSchema = z.object({ content: messageContent });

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
    <form
      onSubmit={handleSubmit(submit)}
      className="bg-background border-t border-white/10 p-3 sm:p-4"
    >
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <Input
            {...register("content")}
            aria-label="Your message"
            aria-invalid={!!error}
            autoComplete="off"
            placeholder="Ask about my work..."
            className={cn(
              "h-11 bg-white/5 text-base text-white placeholder:text-gray-400",
              error && "border-red-500",
            )}
          />
          {error && (
            <p role="alert" className="mt-1 text-xs text-red-400">
              {error.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={disabled}
          aria-label="Send message"
          className="size-11 bg-blue-600 p-0 text-white hover:bg-blue-500"
        >
          <Send aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </form>
  );
}
