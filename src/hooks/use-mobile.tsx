"use client";

import { useSyncExternalStore } from "react";

/** Returns undefined until the browser is known, so callers never load the wrong variant. */
function useMediaQuery(query: string): boolean | undefined {
  return useSyncExternalStore<boolean | undefined>(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);

      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => undefined,
  );
}

export const useIsMobile = () => useMediaQuery("(max-width: 767px)");
export const useHasMouse = () => useMediaQuery("(hover: hover) and (pointer: fine)");
export const usePrefersReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");
