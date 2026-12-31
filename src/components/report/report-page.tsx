"use client";

import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";
import { SectionList } from "@/components/section-list";
import { buildSections } from "./sections";
import type { Report } from "./types";

export function ReportPage({ report }: { report: Report }) {
  const breadcrumbs = [
    { label: "Experience", href: "/experience" },
    report.company,
    { label: report.term },
  ];

  return (
    <PageShell breadcrumbs={breadcrumbs}>
      <PageHeader
        title={report.title}
        facts={[report.role, ...report.facts]}
        tags={report.tags}
        summary={report.summary}
      />
      <SectionList sections={buildSections(report)} />
    </PageShell>
  );
}
