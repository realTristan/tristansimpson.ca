import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TextNow",
  description: "Software Developer Co-op at TextNow.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
