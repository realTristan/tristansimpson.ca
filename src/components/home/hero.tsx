import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";
import { Column } from "@/components/ui/column";
import { Row } from "@/components/ui/row";
import { AnimatedText, rise, stagger } from "./animated-text";

const LETTER_STYLE =
  "inline-block transition-colors duration-200 ease-in-out hover:text-blue-500";

const socialLinks = [
  { href: "https://github.com/realtristan", label: "GitHub" },
  { href: "https://www.linkedin.com/in/tristansimpsonn", label: "LinkedIn" },
];

function WorkLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="underline decoration-white/20 underline-offset-4 transition-colors duration-200 hover:text-blue-500 hover:decoration-blue-500"
    >
      {children}
    </Link>
  );
}

function Role() {
  const role = "full stack developer";

  return (
    <motion.p
      className="w-full text-base tracking-widest text-gray-400 sm:text-lg"
      variants={stagger}
      aria-label={role}
    >
      <AnimatedText text={role} />
    </motion.p>
  );
}

function Name() {
  return (
    <motion.h1
      className="flex flex-col items-center gap-2 font-black tracking-wide sm:gap-4 sm:tracking-widest"
      variants={stagger}
      aria-label="Tristan Simpson, @realtristan"
    >
      <Row className="items-center justify-center gap-2 text-[clamp(2.25rem,11.5vw,3rem)] sm:gap-4 sm:text-7xl md:text-8xl lg:text-9xl">
        <motion.span
          className="text-blue-500 sm:text-6xl md:text-7xl lg:text-8xl"
          variants={rise}
        >
          @
        </motion.span>

        <span className="inline-block">
          <AnimatedText text="realtristan" className={LETTER_STYLE} />
        </span>
      </Row>

      <span className="inline-block text-[clamp(2.25rem,11.5vw,3rem)] sm:text-6xl md:text-7xl lg:text-8xl">
        <AnimatedText text="simpson" className={LETTER_STYLE} />
      </span>
    </motion.h1>
  );
}

function Intro() {
  return (
    <motion.p
      variants={rise}
      className="max-w-md pt-2 text-base leading-relaxed text-balance text-gray-300 sm:max-w-xl sm:text-lg"
    >
      I build <WorkLink href="/experience">internal tools</WorkLink>,{" "}
      <WorkLink href="/experience/yncu">banking systems</WorkLink> and{" "}
      <WorkLink href="/projects/hermes">very fast search</WorkLink>.
    </motion.p>
  );
}

function SocialLinks() {
  return (
    <motion.div
      className="flex flex-row items-center justify-center gap-8 text-base sm:gap-12"
      variants={stagger}
    >
      {socialLinks.map(({ href, label }) => (
        <motion.div key={href} variants={rise}>
          <MagneticButton className="transition-colors duration-200 ease-linear hover:text-blue-500">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 flex-row items-center justify-center gap-2 font-medium text-white/90 drop-shadow transition-colors duration-200 ease-linear hover:text-blue-500"
            >
              {label}
              <ExternalLink className="size-4" />
            </a>
          </MagneticButton>
        </motion.div>
      ))}
    </motion.div>
  );
}

export function Hero() {
  return (
    <motion.div
      className="relative z-10 flex flex-1 flex-col items-center justify-center gap-10 px-4 pb-10 text-center sm:gap-12"
      variants={stagger}
      initial="hidden"
      animate="visible"
    >
      <Column className="items-center gap-4">
        <Role />
        <Name />
        <Intro />
      </Column>

      <SocialLinks />
    </motion.div>
  );
}
