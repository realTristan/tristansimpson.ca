import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Page not found",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <PageShell>
      <PageHeader title="Page not found" facts={["That link is broken or has moved."]} />
      <Link
        href="/"
        className="inline-flex min-h-11 items-center text-blue-400 transition-colors hover:text-blue-300"
      >
        Back to home
      </Link>
    </PageShell>
  );
}
