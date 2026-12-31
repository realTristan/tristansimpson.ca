"use client";

import React from "react";
import { ExternalLink } from "lucide-react";
import Navbar from "@/components/navbar";
import { Cursor } from "@/components/cursor";
import { order } from "@/lib/order";
import { SectionList, type Section } from "@/components/section-list";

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

function toSection({ description, visual, ...item }: ProjectItem): Section {
  if (!visual) {
    return { ...item, content: description };
  }

  return {
    ...item,
    content: (
      <div className="flex flex-col gap-5">
        <p>{description}</p>
        {visual}
      </div>
    ),
  };
}

function ProjectLinks({ links }: { links: ProjectLink[] }) {
  return (
    <div style={order(2)} className="rise flex flex-wrap justify-center gap-3">
      {links.map(({ label, href }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-background/60 pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/10 px-4 text-white transition-colors hover:border-blue-500 hover:text-blue-400"
        >
          {label}
          <ExternalLink aria-hidden="true" className="size-4" />
        </a>
      ))}
    </div>
  );
}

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

      {/* The scene behind this follows the mouse, so only the text and links catch it */}
      <section className="pointer-events-none z-10 mx-auto flex w-full max-w-4xl flex-col items-center gap-6 px-4 pt-10 pb-16 text-center sm:px-12 md:pt-32">
        <h1 className="rise text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>

        <p
          style={order(1)}
          className="rise pointer-events-auto max-w-xl text-base leading-relaxed text-pretty text-gray-300 sm:text-lg"
        >
          {description}
        </p>

        <ProjectLinks links={links} />

        <div style={order(3)} className="rise pointer-events-auto mt-4 w-full">
          <SectionList sections={items.map(toSection)} className="md:backdrop-blur-md" />
        </div>
      </section>
    </main>
  );
}
