import { motion, type Variants } from "framer-motion";

const NON_BREAKING_SPACE = "\u00A0";

/** Shows its children one after another. */
export const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

export const rise: Variants = {
  hidden: { y: 10, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", damping: 12, stiffness: 100 },
  },
};

interface AnimatedTextProps {
  text: string;
  /** Applied to every letter. */
  className?: string;
}

export function AnimatedText({ text, className }: AnimatedTextProps) {
  return text.split("").map((character, index) => (
    <motion.span key={index} variants={rise} className={className}>
      {character === " " ? NON_BREAKING_SPACE : character}
    </motion.span>
  ));
}
