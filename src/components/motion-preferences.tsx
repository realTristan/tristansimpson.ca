"use client";

import { MotionConfig } from "framer-motion";

/** Turns movement off for visitors who ask their device for less of it. */
export function MotionPreferences({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
