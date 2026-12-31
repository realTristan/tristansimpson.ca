"use client";

import type { LucideIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface Section {
  id: string;
  title: string;
  icon?: LucideIcon;
  /** One line that stays visible while the row is closed. */
  result?: string;
  content: React.ReactNode;
}

/** One bordered list of rows. Everything starts closed unless `defaultOpen` is set. */
export function SectionList({
  sections,
  defaultOpen,
  footer,
}: {
  sections: Section[];
  defaultOpen?: string;
  /** A last row inside the same border. */
  footer?: React.ReactNode;
}) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={defaultOpen}
      className="bg-background/60 w-full rounded-xl border border-white/10"
    >
      {sections.map(({ id, title, icon: Icon, result, content }) => (
        <AccordionItem
          key={id}
          value={id}
          className="border-white/10 px-4 last:border-b-0 sm:px-6"
        >
          <AccordionTrigger className="gap-4 py-5 text-left text-white hover:text-blue-400 hover:no-underline focus-visible:text-blue-400">
            <span className="flex min-w-0 items-start gap-3">
              {Icon && (
                <Icon
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-gray-400"
                />
              )}
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-base font-semibold">{title}</span>
                {result && (
                  <span className="text-base font-normal text-gray-400">{result}</span>
                )}
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-left text-base leading-relaxed text-gray-300">
            {content}
          </AccordionContent>
        </AccordionItem>
      ))}
      {footer}
    </Accordion>
  );
}
