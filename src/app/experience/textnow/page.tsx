"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Briefcase,
  CalendarDays,
  FileText,
  Headset,
  LayoutDashboard,
  Layers,
  Scale,
  Users,
  Workflow,
} from "lucide-react";
import { DetailCard, DetailList } from "@/components/detail-card";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";
import { ProjectAccordion, type Project } from "@/components/project-accordion";

function ReportLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-2 self-start text-blue-400 transition-colors hover:text-blue-300"
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}

const Roles = () => (
  <DetailList>
    <DetailCard title="Summer 2026" icon={Briefcase}>
      <ul>
        <li>Led full-stack dashboard work across the company</li>
        <li>
          Shipped eight production systems in the first month, for HR, Legal, Customer
          Care and Engineering
        </li>
        <li>Took projects from requirements and schema design to deployment</li>
      </ul>
      <ReportLink href="/workterms/s26">Read the Summer 2026 report</ReportLink>
    </DetailCard>
    <DetailCard title="Fall 2025" icon={Briefcase}>
      <ul>
        <li>Built 200+ n8n workflows connected to 20+ external APIs</li>
        <li>Led 20+ projects from conception to deployment</li>
        <li>Built a Customer Support Copilot that saves more than $15,000 a year</li>
      </ul>
      <ReportLink href="/workterms/f25">Read the Fall 2025 report</ReportLink>
    </DetailCard>
  </DetailList>
);

/** A project panel: what it does, then what it is built with. */
function panel(summary: string, points: string[], stack?: string) {
  return function Panel() {
    return (
      <DetailList>
        <DetailCard title="Summary" icon={FileText}>
          <p className="max-w-2xl">{summary}</p>
          <ul>
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </DetailCard>
        {stack && (
          <DetailCard title="Tech Stack" icon={Layers}>
            <p>{stack}</p>
          </DetailCard>
        )}
      </DetailList>
    );
  };
}

const projects: Project[] = [
  {
    id: "care-copilot",
    title: "Care Copilot",
    icon: Headset,
    result: "Saves more than $15,000 a year",
    tags: ["Fall 2025", "Summer 2026", "Customer Care"],
    Component: panel(
      "An AI agent that finds relevant documentation while Customer Care agents talk to customers.",
      [
        "Fall 2025: automated support workflows, saving more than $15,000 a year",
        "Summer 2026: added Confluence vector search and an AI agent inside Zendesk",
      ],
      "n8n, pgvector, Confluence, Zendesk",
    ),
  },
  {
    id: "automation",
    title: "Workflow Automation",
    icon: Workflow,
    result: "200+ workflows that replaced hundreds of hours of manual work",
    tags: ["Fall 2025"],
    Component: panel(
      "200+ n8n workflows that removed hundreds of hours of manual work.",
      [
        "Integrates 20+ external APIs, including Salesforce, Slack and Jira",
        "Snowflake pipelines for data sync and analytics",
        "Systems that generate technical documentation and keep it current",
      ],
      "n8n, Python, PostgreSQL, Snowflake",
    ),
  },
  {
    id: "ai-analytics",
    title: "AI Analytics Dashboard",
    icon: BarChart3,
    result: "Tracks AI usage across the company",
    tags: ["Summer 2026", "Engineering"],
    Component: panel(
      "Pulls, cleans and visualizes AI usage across the company.",
      [
        "Connects to dozens of APIs, including Claude, OpenAI and Cursor, each with its own auth, rate limits and formats",
        "Normalizes everything in Snowflake first, which keeps the React side simple",
      ],
      "Ruby on Rails, React, Snowflake",
    ),
  },
  {
    id: "roles",
    title: "Roles",
    icon: Users,
    Component: Roles,
    result: "Two co-op terms, with a report on each",
    tags: [],
  },
  {
    id: "dashboard-builder",
    title: "Metrics Dashboard Builder",
    icon: LayoutDashboard,
    tags: ["Summer 2026"],
    Component: panel(
      "A drag-and-drop site builder that lets teams make their own metrics dashboards without code.",
      [
        "Runs entirely on TextNow infrastructure",
        "The hardest frontend I have shipped so far: component architecture, drag-and-drop state and rendering",
      ],
    ),
  },
  {
    id: "hr",
    title: "HR Analytics and Paid Time Off Dashboards",
    icon: CalendarDays,
    tags: ["Summer 2026", "HR"],
    Component: panel("Two dashboards for the People team and managers.", [
      "HR Analytics shows turnover, hires, promotions and other workforce metrics in one place",
      "Paid Time Off integrates with Dayforce, shows upcoming leave by org, team and person, and flags work at risk while someone is away",
    ]),
  },
  {
    id: "dpia",
    title: "DPIA Dashboard",
    icon: Scale,
    tags: ["Summer 2026", "Legal"],
    Component: panel(
      "Lets Legal run the whole Data Protection Impact Assessment process in one place.",
      [
        "Covers intake, review and approval",
        "Designed by sitting with Legal and mapping their process step by step",
      ],
    ),
  },
  {
    id: "developer-tools",
    title: "Developer Tools",
    icon: Bot,
    tags: ["Fall 2025", "Summer 2026", "Engineering"],
    Component: panel("Automation for the engineering team.", [
      "A unit testing agent that writes tests when someone opens a GitHub pull request",
      "MCP servers for AI integrations",
      "Automated TestRail workflows",
    ]),
  },
];

export default function TextNowPage() {
  return (
    <PageShell
      breadcrumbs={[{ label: "Experience", href: "/experience" }, { label: "TextNow" }]}
    >
      <PageHeader
        title="TextNow"
        facts={["Software Developer Co-op", "Sep 2025 - Present", "Waterloo, Ontario"]}
        tags={["Ruby on Rails", "React", "Snowflake", "Python", "SQL", "n8n"]}
      />
      <ProjectAccordion projects={projects} />
    </PageShell>
  );
}
