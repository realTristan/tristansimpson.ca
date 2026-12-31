import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TextNow",
  description:
    "Internal dashboards, AI tools and workflow automation from two co-op terms at TextNow.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
