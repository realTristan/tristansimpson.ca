import { Canvas } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import { Color } from "three";
import { EffectComposer, SSAO } from "@react-three/postprocessing";
import { PointerBall } from "./pointer-ball";
import { RapierRigidBodies } from "./rapier-rigid-bodies";
import { StaticShapes } from "./static-shapes";
import { cn } from "@/lib/utils";
import { primaryColor } from "./utils/config";
import React, { Suspense, useEffect } from "react";

interface RapierBallsSceneProps {
  className?: string;
  onLoad?: () => void;
  animateIn?: boolean;
  pointerColor?: "primary" | "secondary";
}

export default function RapierBallsScene({
  className,
  onLoad,
  animateIn = true,
  pointerColor = "primary",
}: RapierBallsSceneProps) {
  return (
    <div className={cn("fixed top-0 left-0 z-40 h-screen w-screen", className)}>
      <Canvas
        shadows
        gl={{ alpha: true, stencil: false, antialias: false }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <Physics gravity={[0, 2, 0]}>
            <RapierRigidBodies />
            <PointerBall color={pointerColor} />
            <StaticShapes animateIn={animateIn} />
          </Physics>
          <Loaded onLoad={onLoad} />

          <Lights />
          <Shading />
        </Suspense>
      </Canvas>
    </div>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={1} />
      <spotLight
        position={[20, 20, 25]}
        penumbra={1}
        angle={0.2}
        color="white"
        castShadow
        shadow-mapSize={[512, 512]}
      />
      <directionalLight position={[0, 5, -4]} intensity={4} />
      <directionalLight position={[0, -15, 0]} intensity={2} color={primaryColor} />
    </>
  );
}

/** Darkens the spots where shapes meet. */
function Shading() {
  return (
    <EffectComposer multisampling={0} enableNormalPass>
      <SSAO
        samples={16}
        radius={0.1}
        intensity={20}
        luminanceInfluence={0.6}
        color={new Color("black")}
        worldDistanceThreshold={0}
        worldDistanceFalloff={0}
        worldProximityThreshold={0}
        worldProximityFalloff={0}
      />
    </EffectComposer>
  );
}

/** Mounts only once everything else inside Suspense (the physics engine) is ready. */
function Loaded({ onLoad }: { onLoad?: () => void }) {
  useEffect(() => {
    onLoad?.();
  }, [onLoad]);

  return null;
}
