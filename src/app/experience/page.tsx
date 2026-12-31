"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";

interface Experience {
  title: string;
  role: string;
  period: string;
  description: string;
  initials: string;
  link: string;
}

const experiences: Experience[] = [
  {
    title: "TextNow",
    role: "Software Developer Co-op",
    period: "Sep 2025 - Present",
    description:
      "Built eight internal systems in the first month of my second term, from an AI analytics dashboard to a no-code dashboard builder.",
    initials: "TN",
    link: "/experience/textnow",
  },
  {
    title: "YNCU",
    role: "Full Stack Developer",
    period: "Jun 2024 - Sep 2025",
    description:
      "Led a commercial loan origination system that saved $500,000 at launch and $80,000 a year.",
    initials: "YN",
    link: "/experience/yncu",
  },
  {
    title: "Engineering Ambition",
    role: "Founder and Lead Software Developer",
    period: "Dec 2023 - Jun 2024",
    description:
      "Led 15 student engineers and designers building apps for companies, local organizations and university clubs.",
    initials: "EA",
    link: "/experience/engineering-ambition",
  },
  {
    title: "Dominion Lending",
    role: "Software Developer",
    period: "Jul 2023 - Sep 2023",
    description:
      "Built the corporate website and Pulse, an internal communication platform that saves about $8,000 a year.",
    initials: "DL",
    link: "/experience/dominion-lending",
  },
  {
    title: "University of Guelph",
    role: "Computer Science Student",
    period: "2023 - 2028",
    description:
      "Bachelor of Computing in Computer Science (Co-op), with a minor in Mathematics.",
    initials: "UG",
    link: "/experience/university-of-guelph",
  },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function ExperiencePage() {
  return (
    <PageShell>
      <PageHeader
        title="Experience"
        facts={["Full Stack Developer", "2023 - Present", "Ontario, Canada"]}
        tags={["TypeScript", "React", "Next.js", "Python", "Ruby on Rails", "Azure"]}
      />

      <motion.ol
        variants={container}
        initial="hidden"
        animate="show"
        className="flex w-full flex-col gap-4"
      >
        {experiences.map(({ title, role, period, description, initials, link }) => (
          <motion.li key={title} variants={item}>
            <Link
              href={link}
              className="group bg-background/60 relative flex w-full flex-col gap-4 rounded-xl border border-white/10 p-5 shadow-xl transition-colors hover:border-blue-500/50 sm:p-6"
            >
              <span className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-white/10 text-sm font-semibold text-gray-300 transition-colors group-hover:border-blue-500/50 group-hover:text-blue-400"
                >
                  {initials}
                </span>
                <span className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <span className="flex flex-col">
                    <h2 className="text-lg font-semibold text-white transition-colors group-hover:text-blue-400 sm:text-xl">
                      {title}
                    </h2>
                    <span className="text-base text-gray-400">{role}</span>
                  </span>
                  <span className="text-sm whitespace-nowrap text-gray-400 sm:pt-1">
                    {period}
                  </span>
                </span>
              </span>

              <span className="leading-relaxed text-pretty text-gray-300">
                {description}
              </span>
            </Link>
          </motion.li>
        ))}
      </motion.ol>
    </PageShell>
  );
}
