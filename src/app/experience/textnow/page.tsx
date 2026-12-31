import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "TextNow",
  description: "Experience at TextNow",
};

export default function TextNowPage() {
  return (
    <PageShell
      breadcrumbs={[{ label: "Experience", href: "/experience" }, { label: "TextNow" }]}
    >
      <PageHeader
        title="TextNow"
        facts={["Software Developer", "Sep 2025 - Present", "Waterloo, Ontario"]}
        tags={["Python3", "Javascript", "Snowflake", "n8n", "+ More"]}
      />
    </PageShell>
  );
}
