"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, type LucideIcon } from "lucide-react";
import { SectionList, type Section } from "@/components/section-list";

export interface Project {
  id: string;
  title: string;
  icon: LucideIcon;
  Component: React.FC;
  tags: string[];
  /** Projects with a result are listed first. The rest wait behind a button. */
  result?: string;
}

function toSection({ id, title, icon, result, tags, Component }: Project): Section {
  return {
    id,
    title,
    icon,
    result,
    content: (
      <>
        {tags.length > 0 && (
          <p className="pb-4 text-sm text-gray-400">{tags.join(", ")}</p>
        )}
        <Component />
      </>
    ),
  };
}

interface ProjectAccordionProps {
  projects: Project[];
  moreLabel?: string;
}

export function ProjectAccordion({
  projects,
  moreLabel = "more projects",
}: ProjectAccordionProps) {
  const [showMore, setShowMore] = useState(false);
  const featured = projects.filter((p) => p.result);
  const more = projects.filter((p) => !p.result);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex w-full flex-col items-center gap-4"
    >
      <SectionList sections={featured.map(toSection)} />

      {more.length > 0 && (
        <>
          <button
            type="button"
            aria-expanded={showMore}
            onClick={() => setShowMore((open) => !open)}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg px-4 font-medium text-gray-300 transition-colors hover:text-blue-400"
          >
            {showMore ? "Show less" : `${more.length} ${moreLabel}`}
            <ChevronDown
              aria-hidden="true"
              className={`size-4 transition-transform ${showMore ? "rotate-180" : ""}`}
            />
          </button>
          {showMore && <SectionList sections={more.map(toSection)} />}
        </>
      )}
    </motion.div>
  );
}
