"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Briefcase, University, type LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";

interface Experience {
  title: string;
  role: string;
  period: string;
  description: string;
  icon: LucideIcon;
  link: string;
}

const experiences: Experience[] = [
  {
    title: "TextNow",
    role: "Software Developer Co-op",
    period: "Sep 2025 - Present",
    description:
      "Built eight internal systems in the first month of my second term, from an AI analytics dashboard to a no-code dashboard builder.",
    icon: Briefcase,
    link: "/experience/textnow",
  },
  {
    title: "YNCU",
    role: "Full Stack Developer",
    period: "Jun 2024 - Sep 2025",
    description:
      "Led a commercial loan origination system that saved $500,000 at launch and $80,000 a year.",
    icon: Briefcase,
    link: "/experience/yncu",
  },
  {
    title: "Engineering Ambition",
    role: "Founder and Lead Software Developer",
    period: "Dec 2023 - Jun 2024",
    description:
      "Led 15 student engineers and designers building apps for companies, local organizations and university clubs.",
    icon: Briefcase,
    link: "/experience/university-of-guelph",
  },
  {
    title: "Dominion Lending",
    role: "Software Developer",
    period: "Jul 2023 - Sep 2023",
    description:
      "Built the corporate website and Pulse, an internal communication platform that saves about $8,000 a year.",
    icon: Briefcase,
    link: "/experience/dominion-lending",
  },
  {
    title: "University of Guelph",
    role: "Computer Science Student",
    period: "2023 - 2028",
    description:
      "Bachelor of Computing in Computer Science (Co-op), with a minor in Mathematics.",
    icon: University,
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
        className="flex w-full flex-col gap-4 sm:gap-6"
      >
        {experiences.map(({ title, role, period, description, icon: Icon, link }) => (
          <motion.li key={title} variants={item}>
            <Link
              href={link}
              className="group bg-background/60 relative flex w-full flex-col gap-4 rounded-xl border border-white/10 p-5 shadow-xl transition-colors hover:border-blue-500/50 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="bg-background absolute top-6 -left-3 hidden size-6 items-center justify-center rounded-full border border-white/10 md:flex"
              >
                <span className="size-3 rounded-full bg-blue-500" />
              </span>

              <span className="flex items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-white/10 text-white transition-colors group-hover:border-blue-500/50">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <span className="flex flex-col">
                    <h2 className="text-lg font-semibold text-white sm:text-xl">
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

              <span className="inline-flex items-center gap-2 text-sm font-medium text-blue-400">
                Learn more
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          </motion.li>
        ))}
      </motion.ol>
    </PageShell>
  );
}
