import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dominion Lending",
  description: "The corporate website and the Pulse communication platform.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
