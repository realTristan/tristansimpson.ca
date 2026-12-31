import { order as toOrder } from "@/lib/order";
import { cn } from "@/lib/utils";

interface FadeInProps {
  /** Items with a higher order appear later. */
  order: number;
  className?: string;
  children: React.ReactNode;
}

export function FadeIn({ order, className, children }: FadeInProps) {
  return (
    <div style={toOrder(order)} className={cn("fade", className)}>
      {children}
    </div>
  );
}
