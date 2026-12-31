"use client";

import dynamic from "next/dynamic";
import { Cursor } from "@/components/cursor";
import { Hero } from "@/components/home/hero";
import Navbar from "@/components/navbar";
import { useIsMobile } from "@/hooks/use-mobile";

const ParticleSphere = dynamic(() => import("@/components/particles/particle-sphere"), {
  ssr: false,
});

const MOBILE_PARTICLES = 1200;
const DESKTOP_PARTICLES = 3000;

export default function HomePage() {
  const isMobile = useIsMobile();
  const screenIsKnown = isMobile !== undefined;

  return (
    <main className="relative flex min-h-svh w-full flex-col items-center overflow-x-clip">
      <Navbar />

      {screenIsKnown && (
        <ParticleSphere count={isMobile ? MOBILE_PARTICLES : DESKTOP_PARTICLES} />
      )}

      <Cursor />
      <Hero />
    </main>
  );
}
