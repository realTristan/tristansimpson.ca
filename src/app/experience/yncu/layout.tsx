import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "YNCU",
  description:
    "Commercial lending, ID verification and internal platforms built at Your Neighbourhood Credit Union.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
