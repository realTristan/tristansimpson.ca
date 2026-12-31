import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hermes",
  description:
    "Full-text search and caching for Go, with results in 10 to 300 microseconds.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
