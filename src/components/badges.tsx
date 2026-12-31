import { cn } from "@/lib/utils";

interface BadgesProps {
  labels: string[];
  className?: string;
}

/** Lines of text, so the browser can keep the rows about as wide. */
export function Badges({ labels, className }: BadgesProps) {
  return (
    <div className={cn("-m-1 text-balance", className)}>
      {labels.map((label) => (
        <span
          key={label}
          className="text-foreground m-1 inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold"
        >
          {label}
        </span>
      ))}
    </div>
  );
}
