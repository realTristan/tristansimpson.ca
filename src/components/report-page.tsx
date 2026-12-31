"use client";

import React from "react";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";
import { SectionList, type Section } from "@/components/section-list";

interface Goal {
  area: string;
  title: string;
  plan: string;
  reflection: string;
}

export interface Report {
  title: string;
  term: string;
  company: { label: string; href: string };
  facts: string[];
  tags?: string[];
  summary: string;
  introduction: string;
  employer: { about: string; overview: string[]; relevance: string };
  goals: Goal[];
  role: string;
  roleSummary: string;
  built: { title: string; text: React.ReactNode }[];
  learned: string[];
  next: string[];
  thanks: string[];
}

const Paragraphs = ({ items }: { items: string[] }) => (
  <div className="flex flex-col gap-4">
    {items.map((text) => (
      <p key={text}>{text}</p>
    ))}
  </div>
);

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h4 className="font-semibold text-white">{children}</h4>
);

export function ReportPage({ report }: { report: Report }) {
  const { company, employer } = report;

  const sections: Section[] = [
    { id: "introduction", title: "Introduction", content: <p>{report.introduction}</p> },
    {
      id: "built",
      title: "What I built",
      content: (
        <div className="flex flex-col gap-5">
          <p>{report.roleSummary}</p>
          {report.built.map(({ title, text }) => (
            <div key={title}>
              <Heading>{title}</Heading>
              <p>{text}</p>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "learned",
      title: "What I learned",
      content: <Paragraphs items={report.learned} />,
    },
    {
      id: "goals",
      title: "Learning goals",
      content: (
        <div className="divide-y divide-white/10">
          {report.goals.map((goal) => (
            <div
              key={goal.title}
              className="flex flex-col gap-2 py-5 first:pt-0 last:pb-0"
            >
              <p className="text-sm text-gray-400">{goal.area}</p>
              <Heading>{goal.title}</Heading>
              <p>{goal.plan}</p>
              <blockquote className="border-l-2 border-white/20 pl-4 text-gray-400">
                {goal.reflection}
              </blockquote>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "employer",
      title: "About the employer",
      content: (
        <div className="flex flex-col gap-4">
          <p>{employer.about}</p>
          <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-gray-500">
            {employer.overview.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p>{employer.relevance}</p>
        </div>
      ),
    },
    { id: "next", title: "What's next", content: <Paragraphs items={report.next} /> },
    {
      id: "thanks",
      title: "Acknowledgments",
      content: <Paragraphs items={report.thanks} />,
    },
  ];

  return (
    <PageShell
      breadcrumbs={[
        { label: "Experience", href: "/experience" },
        company,
        { label: report.term },
      ]}
    >
      <PageHeader
        title={report.title}
        facts={[report.role, ...report.facts]}
        tags={report.tags}
        summary={report.summary}
      />
      <SectionList sections={sections} />
    </PageShell>
  );
}
