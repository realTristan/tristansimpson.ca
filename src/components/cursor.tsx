"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { useHasMouse } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

const INTERACTIVE = "a, button, [role='button'], [role='link']";

function isInteractive(target: EventTarget | null) {
  return target instanceof Element && target.closest(INTERACTIVE) !== null;
}

function moveTo(cursor: HTMLElement, { clientX, clientY }: MouseEvent) {
  cursor.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
  cursor.style.opacity = "1";
}

/** Follows the mouse, and reports whether it is over something clickable. */
function useCursor(cursorRef: RefObject<HTMLElement | null>, enabled: boolean) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const page = document.documentElement;

    const handleMove = (event: MouseEvent) => {
      if (cursorRef.current) {
        moveTo(cursorRef.current, event);
      }
    };

    const handleOver = (event: MouseEvent) => {
      setActive(isInteractive(event.target));
    };

    const handleLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = "0";
      }
    };

    document.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseover", handleOver, { passive: true });
    page.addEventListener("mouseleave", handleLeave);

    return () => {
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      page.removeEventListener("mouseleave", handleLeave);
    };
  }, [cursorRef, enabled]);

  return active;
}

export function Cursor() {
  const hasMouse = useHasMouse();
  const cursorRef = useRef<HTMLDivElement>(null);
  const active = useCursor(cursorRef, Boolean(hasMouse));

  if (!hasMouse) {
    return null;
  }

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
