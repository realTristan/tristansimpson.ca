import { motion } from "framer-motion";

const DELAY_STEP = 0.12;
const DURATION = 0.6;

interface FadeInProps {
  /** Items with a higher order appear later. */
  order: number;
  className?: string;
  children: React.ReactNode;
}

export function FadeIn({ order, className, children }: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: order * DELAY_STEP, duration: DURATION }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
