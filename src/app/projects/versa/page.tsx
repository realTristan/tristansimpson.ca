"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Bot, Monitor, Shield } from "lucide-react";
import { ProjectPage, type ProjectItem } from "@/components/project-page";

const StatueScene = dynamic(() => import("@/components/threejs/statue-scene"), {
  ssr: false,
});

const framing = { lift: 0.09, distance: 0.9, lookAtX: 0.5, offsetX: -0.2 };

const items: ProjectItem[] = [
  {
    id: "ui",
    title: "Versa UI",
    description:
      "The desktop interface, built with PyQt5. It monitors in real time, captures screenshots and detects running programs.",
    icon: Monitor,
  },
  {
    id: "discord",
    title: "Versa Discord Bot",
    description:
      "Sends reports to Discord through webhooks, manages VAC keys and lets admins follow a tournament live.",
    icon: Bot,
  },
  {
    id: "reborn",
    title: "Versa Reborn",
    description:
      "A full rewrite in Rust. It adds macro detection and catches HWID and IP spoofing, with a new Discord bot for tokens and automated reports.",
    icon: Shield,
  },
];

export default function VersaPage() {
  const [ready, setReady] = useState(false);

  return (
    <ProjectPage
      title="versa"
      description="Anti-cheat for online tournaments, built as an alternative to MOSS. The original tracks input and captures screenshots in Python. Its successor, Reborn, is rewritten in Rust."
      links={[
        { label: "Versa on GitHub", href: "https://github.com/realTristan/Versa" },
        { label: "Reborn on GitHub", href: "https://github.com/realTristan/reborn" },
      ]}
      items={items}
      sceneReady={ready}
      scene={
        <StatueScene
          modelPath="/lion.glb"
          framing={framing}
          onObjectLoad={() => setReady(true)}
        />
      }
    />
  );
}
