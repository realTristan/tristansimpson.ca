"use client";

import { useEffect, useRef, useState } from "react";
import { useHasMouse } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

const INTERACTIVE = "a, button, [role='button'], [role='link']";

export function Cursor() {
  const hasMouse = useHasMouse();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!hasMouse) return;

    const onMove = (e: MouseEvent) => {
      const el = cursorRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      el.style.opacity = "1";
    };

    const onOver = (e: MouseEvent) => {
      setActive(e.target instanceof Element && e.target.closest(INTERACTIVE) !== null);
    };

    const onLeave = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = "0";
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [hasMouse]);

  if (!hasMouse) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[999] opacity-0 mix-blend-difference"
    >
      <div
        className={cn(
          "-translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white transition-[width,height,background-color] duration-200 ease-linear",
          active ? "bg-background size-12" : "size-6 bg-transparent",
        )}
      />
    </div>
  );
}
