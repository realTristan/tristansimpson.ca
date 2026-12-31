import { order } from "@/lib/order";
import { cn } from "@/lib/utils";

const NON_BREAKING_SPACE = "\u00A0";

interface AnimatedTextProps {
  text: string;
  /** When the first letter shows up. The rest follow it one by one. */
  start: number;
  /** Applied to every letter. */
  className?: string;
}

export function AnimatedText({ text, start, className }: AnimatedTextProps) {
  return text.split("").map((character, index) => (
    <span key={index} style={order(start + index)} className={cn("rise", className)}>
      {character === " " ? NON_BREAKING_SPACE : character}
    </span>
  ));
}
