import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Ambition",
  description: "The student team I founded to build software for local organizations.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
