"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export interface Section {
  id: string;
  title: string;
  icon?: React.ReactNode;
  /** One line that stays visible while the row is closed. */
  result?: string;
  content: React.ReactNode;
}

/** One card with a list of rows. Everything starts closed. */
export function SectionList({
  sections,
  footer,
  className,
}: {
  sections: Section[];
  /** A last row inside the same card. */
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    // Closing the others would move the row that was just opened
    <Accordion
      type="multiple"
      className={cn(
        "bg-background/60 w-full rounded-xl border border-white/10 py-2",
        className,
      )}
    >
      {sections.map(({ id, title, icon, result, content }) => (
        <AccordionItem key={id} value={id} className="px-5 sm:px-6">
          <AccordionTrigger className="group gap-4 py-4 text-left text-white hover:text-blue-400 focus-visible:text-blue-400">
            <span className="flex min-w-0 items-start gap-3">
              {icon && (
                <span
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-gray-400 transition-colors group-hover:text-blue-400 group-focus-visible:text-blue-400 [&_svg]:size-5"
                >
                  {icon}
                </span>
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
