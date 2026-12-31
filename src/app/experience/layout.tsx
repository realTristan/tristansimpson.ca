import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Experience | Tristan Simpson", template: "%s | Tristan Simpson" },
  description:
    "Roles at TextNow, YNCU, Engineering Ambition and Dominion Lending, and what I built at each.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
