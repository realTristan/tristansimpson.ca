"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Navbar from "@/components/navbar";
import { Cursor } from "@/components/cursor";
import { SectionList } from "@/components/section-list";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  /** Shown under the description once the row is open. */
  visual?: React.ReactNode;
}

export interface ProjectLink {
  label: string;
  href: string;
}

interface ProjectPageProps {
  title: string;
  description: string;
  items: ProjectItem[];
  links: ProjectLink[];
  /** Rendered behind the text. */
  backdrop: React.ReactNode;
}

const container: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function ProjectPage({
  title,
  description,
  items,
  links,
  backdrop,
}: ProjectPageProps) {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center overflow-x-clip">
      <Navbar />

      {backdrop}
      <Cursor />

      <motion.section
        className="pointer-events-none z-10 mx-auto w-full max-w-4xl px-4 pt-10 pb-16 text-center sm:px-12 md:pt-32"
        initial="hidden"
        animate="show"
        variants={container}
      >
        <div className="flex flex-col items-center gap-6 rounded-xl border border-white/10 px-4 py-8 shadow-xl sm:px-12 sm:py-10 md:backdrop-blur-md">
          <motion.h1
            variants={item}
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            {title}
          </motion.h1>
          <motion.p
            variants={item}
            className="pointer-events-auto max-w-xl text-base leading-relaxed text-pretty text-gray-300 sm:text-lg"
          >
            {description}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap justify-center gap-3">
            {links.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/10 px-4 text-white transition-colors hover:border-blue-500 hover:text-blue-400"
              >
                {label}
                <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            ))}
          </motion.div>

          <motion.div variants={item} className="pointer-events-auto w-full">
            <SectionList
              sections={items.map(({ description, visual, ...item }) => ({
                ...item,
                content: visual ? (
                  <div className="flex flex-col gap-5">
                    <p>{description}</p>
                    {visual}
                  </div>
                ) : (
                  description
                ),
              }))}
            />
          </motion.div>
        </div>
      </motion.section>
    </main>
  );
}
