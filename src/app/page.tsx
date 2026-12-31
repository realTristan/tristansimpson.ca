"use client";

import dynamic from "next/dynamic";
import { Cursor } from "@/components/cursor";
import { Hero } from "@/components/home/hero";
import Navbar from "@/components/navbar";
import { SceneBoundary } from "@/components/scene-boundary";
import { useIsMobile } from "@/hooks/use-mobile";

const MOBILE_PARTICLES = 1200;
const DESKTOP_PARTICLES = 3000;

const ParticleSphereScene = dynamic(
  () => import("@/components/threejs/particle-sphere"),
  { ssr: false },
);

export default function HomePage() {
  const isMobile = useIsMobile();
  const screenIsKnown = isMobile !== undefined;

  return (
    <main className="relative flex min-h-svh w-full flex-col items-center overflow-x-clip">
      <Navbar />

      {screenIsKnown && (
        <SceneBoundary>
          <ParticleSphereScene count={isMobile ? MOBILE_PARTICLES : DESKTOP_PARTICLES} />
        </SceneBoundary>
      )}

      <Cursor />
      <Hero />
    </main>
  );
}
