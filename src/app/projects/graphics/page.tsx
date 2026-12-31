"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Bolt, Cpu, GitMerge } from "lucide-react";
import { ProjectPage, type ProjectItem } from "@/components/project-page";

const RapierBallsScene = dynamic(
  () => import("@/components/threejs/rapier/rapier-balls-scene"),
  { ssr: false },
);

const items: ProjectItem[] = [
  {
    id: "verlet",
    title: "Verlet",
    description:
      "A C++ physics sandbox built on Verlet integration. It simulates particles, constraints and soft bodies in real time.",
    icon: Bolt,
  },
  {
    id: "cgl",
    title: "CGL",
    description:
      "A C++ wrapper for OpenGL and GLFW, inspired by PyGame. It handles windows, input and 2D or 3D shapes so you can prototype quickly.",
    icon: GitMerge,
  },
  {
    id: "wingl",
    title: "WinGL",
    description:
      "A software renderer in C on the Win32 API. It draws every pixel, shape and character to the window without hardware acceleration.",
    icon: Cpu,
  },
];

export default function GraphicsPage() {
  const [ready, setReady] = useState(false);

  return (
    <ProjectPage
      title="graphics & physics"
      description="Rendering and simulation engines I wrote from scratch, to learn how graphics work all the way down to the pixel."
      links={[
        { label: "Verlet", href: "https://github.com/realTristan/verlet" },
        { label: "CGL", href: "https://github.com/realTristan/cgl" },
        { label: "WinGL", href: "https://github.com/realTristan/wingl" },
      ]}
      visual={
        <figure className="mx-auto flex w-full max-w-lg flex-col gap-2">
          <video
            controls
            muted
            playsInline
            preload="none"
            poster="/projects/verlet.webp"
            width={800}
            height={600}
            aria-label="Verlet simulating hundreds of colliding particles in a circle"
            className="h-auto w-full rounded-lg border border-white/10"
          >
            <source src="/projects/verlet.mp4" type="video/mp4" />
          </video>
          <figcaption className="text-sm text-gray-400">
            Verlet running its fluid demo
          </figcaption>
        </figure>
      }
      items={items}
      sceneReady={ready}
      scene={
        <RapierBallsScene
          className="absolute z-0 h-full w-full"
          animateIn={ready}
          onLoad={() => setReady(true)}
        />
      }
    />
  );
}
