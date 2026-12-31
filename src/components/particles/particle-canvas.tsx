import { Canvas } from "@react-three/fiber";
import { SceneBoundary } from "@/components/scene-boundary";
import { usePrefersReducedMotion } from "@/hooks/use-mobile";

const PIXEL_RATIOS: [number, number] = [1, 1.5];

interface ParticleCanvasProps {
  cameraDistance: number;
  /** Vertical, in degrees. */
  fieldOfView: number;
  children: React.ReactNode;
}

/** Fills the screen with particles, behind the page. */
export function ParticleCanvas({
  cameraDistance,
  fieldOfView,
  children,
}: ParticleCanvasProps) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <SceneBoundary>
      <div aria-hidden="true" className="fade pointer-events-none fixed inset-0 z-0">
        <Canvas
          // Shows the colors exactly as they're written
          flat
          linear
          camera={{ position: [0, 0, cameraDistance], fov: fieldOfView }}
          dpr={PIXEL_RATIOS}
          frameloop={reducedMotion ? "demand" : "always"}
          style={{ pointerEvents: "none" }}
        >
          {children}
        </Canvas>
      </div>
    </SceneBoundary>
  );
}
