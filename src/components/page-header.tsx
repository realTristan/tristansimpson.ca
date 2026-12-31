import { Fragment } from "react";
import * as motion from "framer-motion/client";
import { Badges } from "@/components/badges";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  facts: string[];
  summary?: string;
  tags?: string[];
}

// About how many characters fit on one line of a phone
const PHONE_LINE_LENGTH = 45;

/** One line on wide screens. On phones, the first two share a line if they fit. */
function Facts({ facts }: { facts: string[] }) {
  const firstTwo = facts.slice(0, 2).join("");
  const sharesLine = firstTwo.length <= PHONE_LINE_LENGTH;

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-balance text-gray-400 sm:gap-x-3 sm:text-base">
      {facts.map((fact, index) => {
        const startsLine = index > 1 || (index === 1 && !sharesLine);

        return (
          <Fragment key={fact}>
            {index > 0 && (
              <span aria-hidden="true" className={cn(startsLine && "hidden sm:inline")}>
                •
              </span>
            )}
            <span className={cn(startsLine && "w-full sm:w-auto")}>{fact}</span>
          </Fragment>
        );
      })}
    </div>
  );
}

export function PageHeader({ title, facts, summary, tags }: PageHeaderProps) {
  return (
    <motion.header
      className="flex flex-col items-center justify-center gap-4 pt-10 pb-10 text-center sm:pt-14 sm:pb-12"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-3xl leading-tight font-bold tracking-tight text-balance text-white sm:text-4xl">
        {title}
      </h1>

      <Facts facts={facts} />

      {summary && (
        <p className="max-w-2xl leading-relaxed text-pretty text-gray-300">{summary}</p>
      )}

      {tags && <Badges labels={tags} className="justify-center pt-2" />}
    </motion.header>
  );
}
