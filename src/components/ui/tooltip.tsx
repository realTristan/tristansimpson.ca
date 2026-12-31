"use client";

import * as TooltipPrimitive from "@radix-ui/react-tooltip";

const OPEN_DELAY = 200;
const GAP = 6;
const SCREEN_MARGIN = 8;

interface TooltipProps {
  label: string;
  /** One button or link. It still needs an aria-label. */
  children: React.ReactElement;
}

/** The name of a button that only has an icon, on hover and keyboard focus. */
export function Tooltip({ label, children }: TooltipProps) {
  return (
    <TooltipPrimitive.Provider delayDuration={OPEN_DELAY}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>

        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            sideOffset={GAP}
            collisionPadding={SCREEN_MARGIN}
            className="bg-background animate-in fade-in-0 pointer-events-none z-[110] rounded-md border border-white/10 px-2.5 py-1.5 text-xs font-medium text-white shadow-xl"
          >
            {label}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
