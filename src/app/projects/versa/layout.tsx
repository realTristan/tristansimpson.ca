import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Versa",
  description: "Tournament anti-cheat in Python, rewritten in Rust as Versa Reborn.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
