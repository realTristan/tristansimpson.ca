"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { SceneBoundary } from "@/components/scene-boundary";
import { SceneLoader } from "@/components/scene-loader";
import type { StatueFraming } from "@/components/threejs/statue-scene";
import { useIsMobile, usePrefersReducedMotion } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

const StatueScene = dynamic(() => import("@/components/threejs/statue-scene"), {
  ssr: false,
});

const BallsScene = dynamic(
  () => import("@/components/threejs/rapier/rapier-balls-scene"),
  { ssr: false },
);

interface SceneBackdropProps {
  /** Where the loading state goes. */
  loaderClassName: string;
  children: (scene: { ready: boolean; onLoad: () => void }) => React.ReactNode;
}

/** Desktop only. Fades a 3D scene in behind the text, which never waits for it. */
function SceneBackdrop({ loaderClassName, children }: SceneBackdropProps) {
  const isMobile = useIsMobile();
  const [ready, setReady] = useState(false);
  const onLoad = useCallback(() => setReady(true), []);

  if (isMobile !== false) {
    return null;
  }

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0">
      <SceneBoundary>
        {!ready && <SceneLoader className={loaderClassName} />}
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-700",
            ready ? "opacity-100" : "opacity-0",
          )}
        >
          {children({ ready, onLoad })}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#050505] from-15% to-transparent to-80%" />
        </div>
      </SceneBoundary>
    </div>
  );
}

interface StatueBackdropProps {
  modelPath: string;
  framing: StatueFraming;
}

export function StatueBackdrop({ modelPath, framing }: StatueBackdropProps) {
  return (
    <SceneBackdrop loaderClassName="top-1/3 left-[8vw]">
      {({ onLoad }) => (
        <StatueScene modelPath={modelPath} framing={framing} onLoad={onLoad} />
      )}
    </SceneBackdrop>
  );
}

/** The balls never stop moving, so visitors who prefer less motion go without. */
export function BallsBackdrop() {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion !== false) {
    return null;
  }

  return (
    <SceneBackdrop loaderClassName="top-1/3 left-[8vw]">
      {({ ready, onLoad }) => <BallsScene animateIn={ready} onLoad={onLoad} />}
    </SceneBackdrop>
  );
}
