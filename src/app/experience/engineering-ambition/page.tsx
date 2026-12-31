import type { Metadata } from "next";
import { ClipboardList, FileText } from "lucide-react";
import { DetailCard, DetailList } from "@/components/detail-card";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Engineering Ambition",
  description: "The student team I founded to build software for local organizations.",
};

export default function EngineeringAmbitionPage() {
  return (
    <PageShell
      breadcrumbs={[
        { label: "Experience", href: "/experience" },
        { label: "Engineering Ambition" },
      ]}
    >
      <PageHeader
        title="Engineering Ambition"
        facts={["Founder and Lead Software Developer", "Dec 2023 - Jun 2024"]}
        summary="A team of 15 student engineers and designers building real software for local organizations, and getting real experience from it."
        tags={["TypeScript", "React", "Next.js", "tRPC", "Python", "PostgreSQL", "AWS"]}
      />
      <DetailList>
        <DetailCard title="What we built" icon={FileText}>
          <p>
            Full-stack applications for companies, local organizations and university
            clubs.
          </p>
        </DetailCard>
        <DetailCard title="My role" icon={ClipboardList}>
          <ul>
            <li>Founded the team and led it from ideas through design to release</li>
            <li>Planned milestones, ran meetings and kept the documentation current</li>
            <li>Reviewed and refactored the team&apos;s code</li>
            <li>Maintained the development systems and infrastructure</li>
          </ul>
        </DetailCard>
      </DetailList>
    </PageShell>
  );
}
