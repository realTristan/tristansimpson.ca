import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";

const reports = [
  { title: "Summer 2026 report", href: "/workterms/s26" },
  { title: "Fall 2025 report", href: "/workterms/f25" },
];

export default function TextNowPage() {
  return (
    <PageShell
      breadcrumbs={[{ label: "Experience", href: "/experience" }, { label: "TextNow" }]}
    >
      <PageHeader
        title="TextNow"
        facts={["Software Developer Co-op", "Sep 2025 - Present", "Waterloo, Ontario"]}
      />
      <ul className="bg-background/60 w-full divide-y divide-white/10 rounded-xl border border-white/10">
        {reports.map(({ title, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="flex items-center justify-between gap-4 px-4 py-5 font-semibold text-white transition-colors hover:text-blue-400 sm:px-6"
            >
              {title}
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
