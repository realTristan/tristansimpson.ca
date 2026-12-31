import type { Metadata } from "next";
import { TRPCProvider } from "@/lib/trpc/client";

export const metadata: Metadata = {
  title: "Journey",
  description: "Chat with an AI version of Tristan about his experience and projects.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <TRPCProvider>{children}</TRPCProvider>;
}
