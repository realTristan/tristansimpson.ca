"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Cursor } from "@/components/cursor";
import { SceneBoundary } from "@/components/scene-boundary";
import Navbar from "@/components/navbar";
import { cn } from "@/lib/utils";
import { motion, Variants } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";
import { Column } from "@/components/ui/column";
import { Row } from "@/components/ui/row";
import { useIsMobile } from "@/hooks/use-mobile";

const ParticleSphereScene = dynamic(
  () => import("@/components/threejs/particle-sphere"),
  { ssr: false },
);

const HomePage = () => {
  const isMobile = useIsMobile();

  return (
    <main className="relative flex min-h-svh w-full flex-col items-center overflow-x-clip">
      <Navbar />

      {isMobile !== undefined && (
        <SceneBoundary>
          <ParticleSphereScene count={isMobile ? 1200 : 3000} />
        </SceneBoundary>
      )}

      <Cursor />

      <AnimatedHeader
        firstName="realtristan"
        lastName="simpson"
        subheader="full stack developer"
        className="relative z-10 pb-10"
      />

      <SelectedWork />
    </main>
  );
};

const work = [
  {
    href: "/experience/yncu",
    title: "Loan system for YNCU",
    result: "Saved $500,000 at launch",
  },
  {
    href: "/experience/textnow",
    title: "Internal tools at TextNow",
    result: "Eight systems in one month",
  },
  {
    href: "/projects/hermes",
    title: "Hermes search engine",
    result: "Answers in microseconds",
  },
];

const SelectedWork = () => (
  <motion.nav
    aria-label="Selected work"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.8, duration: 0.6 }}
    className="relative z-10 grid w-full max-w-4xl px-4 pb-8 sm:grid-cols-3 sm:gap-8 sm:px-12 sm:pb-12"
  >
    {work.map(({ href, title, result }) => (
      <Link
        key={href}
        href={href}
        className="group flex flex-col border-t border-white/10 py-3 transition-colors hover:border-blue-500 sm:py-4"
      >
        <span className="font-semibold text-white transition-colors group-hover:text-blue-400">
          {title}
        </span>
        <span className="text-sm text-gray-400">{result}</span>
      </Link>
    ))}
  </motion.nav>
);

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const letter: Variants = {
  hidden: { y: 10, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 100,
    },
  },
};

const AnimatedHeader = ({
  firstName,
  lastName,
  subheader,
  className,
}: {
  firstName: string;
  lastName: string;
  subheader?: string;
  className?: string;
}) => {
  return (
    <motion.div
      className={cn(
        "flex flex-1 flex-col items-center justify-center gap-10 px-4 text-center sm:gap-12",
        className,
      )}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      <Column className="items-center gap-4">
        {subheader && (
          <motion.p
            className="w-full text-base tracking-widest text-gray-400 sm:text-lg"
            variants={container}
            aria-label={subheader}
          >
            {subheader.split("").map((char, i) => (
              <motion.span key={i} variants={letter}>
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.p>
        )}

        <motion.h1
          className="flex flex-col items-center gap-2 font-black tracking-wide sm:gap-4 sm:tracking-widest"
          variants={container}
          aria-label="Tristan Simpson, @realtristan"
        >
          {/* First Name */}
          <Row className="items-center justify-center gap-2 text-[clamp(2.25rem,11.5vw,3rem)] sm:gap-4 sm:text-7xl md:text-8xl lg:text-9xl">
            <motion.span
              className="text-blue-500 sm:text-6xl md:text-7xl lg:text-8xl"
              variants={letter}
            >
              @
            </motion.span>

            <span className="inline-block">
              {firstName.split("").map((char, i) => (
                <motion.span
                  key={i}
                  variants={letter}
                  className="inline-block transition-colors duration-200 ease-in-out hover:text-blue-500"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </span>
          </Row>

          <span className="inline-block text-[clamp(2.25rem,11.5vw,3rem)] sm:text-6xl md:text-7xl lg:text-8xl">
            {lastName.split("").map((char, i) => (
              <motion.span
                key={i}
                variants={letter}
                className="inline-block transition-colors duration-200 ease-in-out hover:text-blue-500"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        <motion.p
          variants={letter}
          className="max-w-md pt-2 text-base leading-relaxed text-balance text-gray-300 sm:max-w-xl sm:text-lg"
        >
          I build internal tools, banking systems and very fast search.
        </motion.p>
      </Column>

      <motion.div
        className="flex flex-row items-center justify-center gap-8 text-base sm:gap-12"
        variants={container}
      >
        <motion.div variants={letter}>
          <MagneticButton className="transition-colors duration-200 ease-linear hover:text-blue-500">
            <a
              href="https://github.com/realtristan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 flex-row items-center justify-center gap-2 font-medium text-white/90 drop-shadow transition-colors duration-200 ease-linear hover:text-blue-500"
            >
              GitHub
              <ExternalLink className="size-4" />
            </a>
          </MagneticButton>
        </motion.div>

        <motion.div variants={letter}>
          <MagneticButton className="transition-colors duration-200 ease-linear hover:text-blue-500">
            <a
              href="https://www.linkedin.com/in/tristansimpsonn"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 flex-row items-center justify-center gap-2 font-medium text-white/90 drop-shadow transition-colors duration-200 ease-linear hover:text-blue-500"
            >
              LinkedIn
              <ExternalLink className="size-4" />
            </a>
          </MagneticButton>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default HomePage;
