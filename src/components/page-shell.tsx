"use client";

import React from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/navbar";
import { Cursor } from "@/components/cursor";
import { SceneBoundary } from "@/components/scene-boundary";
import { useIsMobile } from "@/hooks/use-mobile";
import { PageBreadcrumb, type BreadcrumbSegment } from "@/components/page-breadcrumb";

const AmbientParticlesScene = dynamic(
  () => import("@/components/threejs/ambient-particles"),
  { ssr: false },
);

interface PageShellProps {
  children: React.ReactNode;
  breadcrumbs?: BreadcrumbSegment[];
  showParticles?: boolean;
}

export function PageShell({
  children,
  breadcrumbs,
  showParticles = true,
}: PageShellProps) {
  const isMobile = useIsMobile();

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center overflow-x-clip pb-16">
      <Navbar />

      {isMobile === false && showParticles && (
        <SceneBoundary>
          <AmbientParticlesScene />
        </SceneBoundary>
      )}
      <Cursor />

      {breadcrumbs && breadcrumbs.length > 0 && (
        <div className="z-20 mx-auto w-full max-w-4xl px-4 pt-6 sm:px-12">
          <PageBreadcrumb segments={breadcrumbs} />
        </div>
      )}

      <div className="z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-4 sm:px-12">
        {children}
      </div>
    </main>
  );
}
