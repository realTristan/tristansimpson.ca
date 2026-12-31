import type { Metadata } from "next";
import Link from "next/link";
import type { Variants } from "framer-motion";
import * as motion from "framer-motion/client";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Roles at TextNow, YNCU and Engineering Ambition, and what I built at each.",
};

interface Experience {
  title: string;
  role: string;
  period: string;
  description: string;
  link: string;
}

const experiences: Experience[] = [
  {
    title: "TextNow",
    role: "Software Developer",
    period: "Sep 2025 - Present",
    description: "Full-stack development and AI integration",
    link: "/experience/textnow",
  },
  {
    title: "YNCU",
    role: "Full Stack Developer",
    period: "Jun 2024 - Sep 2025",
    description:
      "Led a commercial loan origination system that saved $500,000 at launch and $80,000 a year.",
    link: "/experience/yncu",
  },
  {
    title: "Engineering Ambition",
    role: "Founder and Lead Software Developer",
    period: "Dec 2023 - Jun 2024",
    description:
      "Led 15 student engineers and designers building apps for companies, local organizations and university clubs.",
    link: "/experience/engineering-ambition",
  },
  {
    title: "University of Guelph",
    role: "Computer Science Student",
    period: "2023 - 2028",
    description:
      "Bachelor of Computing in Computer Science (Co-op), with a minor in Mathematics.",
    link: "/experience/university-of-guelph",
  },
];

const reports = [
  { term: "Summer 2026", link: "/workterms/s26" },
  { term: "Fall 2025", link: "/workterms/f25" },
  { term: "Summer 2025", link: "/workterms/s25" },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

function WorkTermReports() {
  return (
    <section className="flex w-full flex-col items-center gap-3 pt-10 text-center">
      <h2 className="text-base font-semibold text-white">Work term reports</h2>
      <ul className="flex flex-wrap justify-center gap-x-6">
        {reports.map(({ term, link }) => (
          <li key={link}>
            <Link
              href={link}
              className="flex min-h-11 items-center text-gray-400 transition-colors hover:text-blue-400"
            >
              {term}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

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
        {experiences.map(({ title, role, period, description, link }) => (
          <motion.li key={title} variants={item}>
            <Link
              href={link}
              className="group bg-background/60 relative flex w-full flex-col gap-4 rounded-xl border border-white/10 p-5 shadow-xl transition-colors hover:border-blue-500/50 sm:p-6"
            >
              <div className="flex w-full flex-col sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="flex flex-col">
                  <h2 className="text-lg font-semibold text-white transition-colors group-hover:text-blue-400 sm:text-xl">
                    {title}
                  </h2>
                  <p className="text-base text-gray-400">{role}</p>
                </div>
                <p className="text-sm whitespace-nowrap text-gray-400 sm:pt-1">
                  {period}
                </p>
              </div>
              <p className="leading-relaxed text-pretty text-gray-300">{description}</p>
            </Link>
          </motion.li>
        ))}
      </motion.ol>

      <WorkTermReports />
    </PageShell>
  );
}
