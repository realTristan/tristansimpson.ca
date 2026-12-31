import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "University of Guelph",
  description: "Clubs, teams and projects from my Computer Science degree.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
