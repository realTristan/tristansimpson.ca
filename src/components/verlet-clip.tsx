"use client";

import { useReducedMotion } from "framer-motion";

/** Loops silently while the Verlet row is open. Stays on the poster if motion is reduced. */
export function VerletClip() {
  const reduceMotion = useReducedMotion();

  return (
    <video
      autoPlay={!reduceMotion}
      loop
      muted
      playsInline
      preload={reduceMotion ? "none" : "auto"}
      poster="/projects/verlet.webp"
      width={800}
      height={600}
      aria-label="Verlet simulating hundreds of colliding particles in a circle"
      className="h-auto w-full rounded-lg"
    >
      <source src="/projects/verlet.mp4" type="video/mp4" />
    </video>
  );
}
