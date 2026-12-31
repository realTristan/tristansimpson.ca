import { Fragment } from "react";
import * as motion from "framer-motion/client";

interface PageHeaderProps {
  title: string;
  facts: string[];
  summary?: string;
  tags?: string[];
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

      <div className="flex flex-col items-center justify-center gap-1 text-base text-gray-400 sm:flex-row sm:gap-3">
        {facts.map((fact, i) => (
          <Fragment key={fact}>
            {i > 0 && (
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
            )}
            <span>{fact}</span>
          </Fragment>
        ))}
      </div>

      {summary && (
        <p className="max-w-2xl leading-relaxed text-pretty text-gray-300">{summary}</p>
      )}

      {tags && (
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border px-2.5 py-0.5 text-xs font-semibold"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.header>
  );
}
