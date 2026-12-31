import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";
import { cn } from "@/lib/utils";
import { AnimatedText, rise, stagger } from "./animated-text";

// The gap after the last letter would push each line slightly off center
const TRIM_LETTER_SPACING = "-mr-[0.03em]";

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
      className="underline decoration-white/20 decoration-1 underline-offset-[6px] transition-colors duration-200 [text-decoration-skip-ink:none] hover:text-blue-500 hover:decoration-blue-500"
    >
      {children}
    </Link>
  );
}

function Role() {
  const role = "full stack developer";

  return (
    <motion.p
      className="-mr-[0.1em] text-base tracking-widest text-gray-400 sm:text-lg"
      variants={stagger}
    >
      <span className="sr-only">{role}</span>
      <span aria-hidden="true">
        <AnimatedText text={role} />
      </span>
    </motion.p>
  );
}

function Name() {
  return (
    <motion.h1
      className="flex flex-col items-center gap-1 font-black tracking-wide sm:gap-4 sm:tracking-widest"
      variants={stagger}
    >
      <span className="sr-only">Tristan Simpson, @realtristan</span>

      <span
        aria-hidden="true"
        className="flex w-full flex-row items-center justify-center gap-1 text-[clamp(2.25rem,11.5vw,3rem)] leading-none sm:gap-4 sm:text-7xl md:text-8xl lg:text-9xl"
      >
        <motion.span
          className="text-blue-500 sm:text-6xl md:text-7xl lg:text-8xl"
          variants={rise}
        >
          @
        </motion.span>

        <span className={cn("inline-block", TRIM_LETTER_SPACING)}>
          <AnimatedText text="realtristan" className={LETTER_STYLE} />
        </span>
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "inline-block text-[clamp(2.25rem,11.5vw,3rem)] leading-none sm:text-6xl md:text-7xl lg:text-8xl",
          TRIM_LETTER_SPACING,
        )}
      >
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
      I&apos;ve built <WorkLink href="/experience">internal tools</WorkLink>,{" "}
      <WorkLink href="/experience/yncu">banking systems</WorkLink> and a{" "}
      <WorkLink href="/projects/hermes">really fast search engine</WorkLink>.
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
              <ExternalLink aria-hidden="true" className="size-4" />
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
      <div className="flex w-full flex-col items-center gap-4">
        <Role />
        <Name />
        <Intro />
      </div>

      <SocialLinks />
    </motion.div>
  );
}
