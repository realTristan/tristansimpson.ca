import type { Metadata } from "next";
import { Database, Search, Zap } from "lucide-react";
import { HermesBenchmark } from "@/components/hermes-benchmark";
import { ProjectPage, type ProjectItem } from "@/components/project-page";
import { StatueBackdrop } from "@/components/scene-backdrop";

export const metadata: Metadata = {
  title: "Hermes",
  description:
    "Full-text search and caching for Go, with results in 1 to 300 microseconds.",
};

const framing = { lift: -0.05, distance: 0.4, lookAtX: 0, offsetX: -0.25 };

const items: ProjectItem[] = [
  {
    id: "cache",
    title: "Hermes Cache",
    description:
      "A thread-safe, in-memory cache for Go. It runs inside your program, so there's no separate service to set up.",
    icon: <Database />,
  },
  {
    id: "fts",
    title: "Hermes FTS",
    description:
      "The search engine behind it. It has fuzzy matching and a strict mode, and you can set the word length and storage limits.",
    icon: <Search />,
    visual: <HermesBenchmark />,
  },
  {
    id: "websocket",
    title: "Hermes WebSocket",
    description:
      "Use Hermes from any language. The WebSocket API covers the cache, search and server stats.",
    icon: <Zap />,
  },
];

export default function HermesPage() {
  return (
    <ProjectPage
      title="hermes"
      description="Full-text search and caching for Go. Hermes answers searches in 1 to 300 microseconds, straight from memory."
      links={[{ label: "View on GitHub", href: "https://github.com/realTristan/hermes" }]}
      items={items}
      backdrop={<StatueBackdrop modelPath="/apollo.glb" framing={framing} />}
    />
  );
}
