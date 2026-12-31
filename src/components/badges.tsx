import { cn } from "@/lib/utils";

interface BadgesProps {
  labels: string[];
  className?: string;
}

export function Badges({ labels, className }: BadgesProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {labels.map((label) => (
        <span
          key={label}
          className="text-foreground rounded-full border px-2.5 py-0.5 text-xs font-semibold"
        >
          {label}
        </span>
      ))}
    </div>
  );
}
