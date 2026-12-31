import { cn } from "@/lib/utils";

/** Shows where the 3D is going to be. It waits a moment, so fast connections never see it. */
export function SceneLoader({ className }: { className?: string }) {
  return (
    <div className={cn("fade absolute [--order:4]", className)}>
      <div className="size-10 animate-spin rounded-full border-2 border-white/10 border-t-blue-500" />
    </div>
  );
}
