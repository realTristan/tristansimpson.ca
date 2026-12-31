"use client";

import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface Project {
  id: string;
  title: string;
  icon: LucideIcon;
  Component: React.FC;
  tags: string[];
}

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function ProjectAccordion({ projects }: { projects: Project[] }) {
  const defaultId = projects[0]?.id ?? "";
  const [seen, setSeen] = useState<string[]>([defaultId]);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="w-full">
      <Accordion
        type="single"
        collapsible
        className="flex w-full flex-col gap-4"
        defaultValue={defaultId}
        onValueChange={(id) =>
          setSeen((prev) => (!id || prev.includes(id) ? prev : [...prev, id]))
        }
      >
        {projects.map(({ id, title, icon: Icon, tags, Component }) => (
          <motion.div
            key={id}
            variants={item}
            className="bg-background/60 relative w-full rounded-xl border border-white/10 shadow-xl transition-colors hover:border-blue-500/50"
          >
            <div
              aria-hidden="true"
              className="bg-background absolute top-5 -left-3 hidden size-6 items-center justify-center rounded-full border border-white/10 md:flex"
            >
              <div
                className={cn("size-3 rounded-full", !seen.includes(id) && "bg-blue-500")}
              />
            </div>

            <AccordionItem value={id} className="border-b-0 px-4 sm:px-6">
              <AccordionTrigger className="group gap-3 py-5 text-left text-base font-semibold text-white hover:text-blue-400 hover:no-underline focus-visible:text-blue-400 md:text-lg">
                <span className="flex min-w-0 flex-1 items-start gap-3">
                  <Icon className="mt-0.5 size-5 shrink-0 text-white transition group-hover:text-blue-400 md:mt-1" />
                  <span className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
                    <span>{title}</span>
                    {tags.length > 0 && (
                      <span className="flex flex-wrap gap-1.5 md:justify-end">
                        {tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="font-medium text-gray-300"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </span>
                    )}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-0">
                <Component />
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>
    </motion.div>
  );
}
