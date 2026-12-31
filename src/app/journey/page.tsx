import type { Metadata } from "next";
import { Chat } from "@/components/chat/chat";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";
import { TRPCProvider } from "@/lib/trpc/client";

export const metadata: Metadata = {
  title: "Ask me",
  description: "Chat with an AI version of Tristan about his experience and projects.",
};

export default function AskMePage() {
  return (
    <PageShell>
      <PageHeader
        title="Ask me"
        facts={["Chat with an AI version of me about my work and projects"]}
      />
      <TRPCProvider>
        <Chat />
      </TRPCProvider>
    </PageShell>
  );
}
