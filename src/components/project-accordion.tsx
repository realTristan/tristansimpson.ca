"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionList, type Section } from "@/components/section-list";

export interface Project {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
  tags: string[];
  /** Projects with a result are listed first. The rest wait behind the last row. */
  result?: string;
}

function toSection({ id, title, icon, result, tags, content }: Project): Section {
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
        {content}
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
  const featured = projects.filter(({ result }) => result);
  const more = projects.filter(({ result }) => !result);
  const visible = showMore ? [...featured, ...more] : featured;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full"
    >
      <SectionList
        sections={visible.map(toSection)}
        footer={
          more.length > 0 && (
            <button
              type="button"
              aria-expanded={showMore}
              onClick={() => setShowMore((open) => !open)}
              className="flex w-full items-center justify-between gap-4 px-4 py-5 text-left font-medium text-gray-400 transition-colors hover:text-blue-400 sm:px-6"
            >
              {showMore ? "Show less" : `${more.length} ${moreLabel}`}
              <ChevronDown
                aria-hidden="true"
                className={`size-4 shrink-0 transition-transform ${showMore ? "rotate-180" : ""}`}
              />
            </button>
          )
        }
      />
    </motion.div>
  );
}
