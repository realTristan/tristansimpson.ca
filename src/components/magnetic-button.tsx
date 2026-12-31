"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

const SPRING = { stiffness: 300, damping: 20 };
const MAX_DISTANCE = 40;
const PULL = 0.3;

/** How far to move towards a mouse that is this far from the center. */
function getPull(distance: number) {
  return Math.max(Math.min(distance, MAX_DISTANCE), -MAX_DISTANCE) * PULL;
}

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
}

export function MagneticButton({ children, className }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  function handleMouseMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect();

    if (!rect || reducedMotion) {
      return;
    }

    x.set(getPull(e.clientX - rect.left - rect.width / 2));
    y.set(getPull(e.clientY - rect.top - rect.height / 2));
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY, display: "inline-block" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("cursor-pointer", className)}
    >
      {children}
    </motion.div>
  );
}
