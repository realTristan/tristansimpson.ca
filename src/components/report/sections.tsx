import type { Section } from "@/components/section-list";
import type { BuiltItem, Employer, Goal, Report } from "./types";

function Heading({ children }: { children: React.ReactNode }) {
  return <h4 className="font-semibold text-white">{children}</h4>;
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

function BuiltSection({ summary, items }: { summary: string; items: BuiltItem[] }) {
  return (
    <div className="flex flex-col gap-5">
      <p>{summary}</p>

      {items.map(({ title, text }) => (
        <div key={title}>
          <Heading>{title}</Heading>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

function GoalsSection({ goals }: { goals: Goal[] }) {
  return (
    <div className="divide-y divide-white/10">
      {goals.map(({ area, title, plan, reflection }) => (
        <div key={title} className="flex flex-col gap-2 py-5 first:pt-0 last:pb-0">
          <p className="text-sm text-gray-400">{area}</p>
          <Heading>{title}</Heading>
          <p>{plan}</p>
          <blockquote className="border-l-2 border-white/20 pl-4 text-gray-400">
            {reflection}
          </blockquote>
        </div>
      ))}
    </div>
  );
}

function EmployerSection({ employer }: { employer: Employer }) {
  return (
    <div className="flex flex-col gap-4">
      <p>{employer.about}</p>
      <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-gray-500">
        {employer.overview.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <p>{employer.relevance}</p>
    </div>
  );
}

export function buildSections(report: Report): Section[] {
  return [
    {
      id: "introduction",
      title: "Introduction",
      content: <p>{report.introduction}</p>,
    },
    {
      id: "built",
      title: "What I built",
      content: <BuiltSection summary={report.roleSummary} items={report.built} />,
    },
    {
      id: "learned",
      title: "What I learned",
      content: <Paragraphs items={report.learned} />,
    },
    {
      id: "goals",
      title: "Learning goals",
      content: <GoalsSection goals={report.goals} />,
    },
    {
      id: "employer",
      title: "About the employer",
      content: <EmployerSection employer={report.employer} />,
    },
    {
      id: "next",
      title: "What's next",
      content: <Paragraphs items={report.next} />,
    },
    {
      id: "thanks",
      title: "Acknowledgments",
      content: <Paragraphs items={report.thanks} />,
    },
  ];
}
