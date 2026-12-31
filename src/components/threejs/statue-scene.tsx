"use client";

import { Center } from "@react-three/drei";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import { Box3, Vector3, type Camera, type Object3D, type PointLight } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { usePrefersReducedMotion } from "@/hooks/use-mobile";
import { usePointer } from "@/hooks/use-pointer";
import type { Palette } from "@/components/particles/colors";
import { DriftingParticles } from "@/components/particles/drifting-particles";
import { MAX_FRAME_TIME } from "@/components/particles/motion";

/** Camera height, as a share of the model's height. */
const EYE_LEVEL = 0.3;

const LIGHT_RANGE_X = 4;
const LIGHT_RANGE_Y = 4.5;
const LIGHT_OFFSET_Y = 1.1;

// Three.js tones these down, to the same blues the other pages use
const PARTICLE_PALETTE: Palette = {
  primary: [0.533, 0.8, 1],
  secondary: [0.114, 0.306, 0.847],
  secondaryRatio: 0.2,
};

/** Where the light aims until the mouse first moves. */
const LIGHT_START = { x: 0, y: 0.2 };

/** Far off to the side, so the light sweeps in. */
const LIGHT_ENTRANCE = [30, 3, 1.8] as const;

/** Where the light ends up. With reduced motion it's already there. */
const LIGHT_RESTING = [
  LIGHT_START.x * LIGHT_RANGE_X,
  LIGHT_START.y * LIGHT_RANGE_Y + LIGHT_OFFSET_Y,
  1.8,
] as const;

export interface StatueFraming {
  lift: number;
  distance: number;
  lookAtX: number;
  offsetX: number;
}

interface StatueSceneProps {
  modelPath: string;
  framing: StatueFraming;
  onLoad: () => void;
}

export default function StatueScene({ modelPath, framing, onLoad }: StatueSceneProps) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <Canvas
      className="pointer-events-none absolute inset-0 z-auto m-0 h-full w-full"
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        alpha: true,
      }}
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? "demand" : "always"}
      style={{
        background: "radial-gradient(circle at center, #171717 0%, #050505 58%)",
      }}
    >
      <ambientLight intensity={0.02} />
      <DriftingParticles
        count={300}
        spread={8}
        speed={0.08}
        parallax={0.2}
        size={0.015}
        palette={PARTICLE_PALETTE}
      />
      <Suspense fallback={null}>
        <Model modelPath={modelPath} framing={framing} onLoad={onLoad} />
      </Suspense>
    </Canvas>
  );
}

interface ModelProps {
  modelPath: string;
  framing: StatueFraming;
  onLoad: () => void;
}

/** Places the camera to fit the model, and returns how far to lift the model. */
function frameModel(model: Object3D, camera: Camera, framing: StatueFraming) {
  const size = new Box3().setFromObject(model).getSize(new Vector3());
  const eyeLevel = size.y * EYE_LEVEL;
  const distance = Math.max(size.x, size.y, size.z) * framing.distance;

  camera.position.set(0, eyeLevel, distance);
  camera.lookAt(framing.lookAtX, eyeLevel, 0);

  return size.y * framing.lift;
}

/** A light that slowly follows the mouse. */
function PointerLight() {
  const lightRef = useRef<PointLight>(null);
  const pointer = usePointer(LIGHT_START);
  const reducedMotion = usePrefersReducedMotion();

  useFrame((_, delta) => {
    const light = lightRef.current;

    if (!light) {
      return;
    }

    const step = Math.min(delta, MAX_FRAME_TIME);

    const targetX = pointer.current.x * LIGHT_RANGE_X;
    const targetY = pointer.current.y * LIGHT_RANGE_Y + LIGHT_OFFSET_Y;

    light.position.x += (targetX - light.position.x) * 2 * step;
    light.position.y += (targetY - light.position.y) * step;
  });

  return (
    <pointLight
      ref={lightRef}
      position={reducedMotion ? LIGHT_RESTING : LIGHT_ENTRANCE}
      distance={6}
      decay={2.5}
      intensity={0.45}
      color={0xfff0e5}
    />
  );
}

function Model({ modelPath, framing, onLoad }: ModelProps) {
  const [lift, setLift] = useState(0);
  const hasInitialized = useRef(false);
  const camera = useThree((state) => state.camera);

  const { scene } = useLoader(GLTFLoader, modelPath, (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });

  useEffect(() => {
    if (hasInitialized.current) {
      return;
    }

    hasInitialized.current = true;
    setLift(frameModel(scene, camera, framing));
    onLoad();
  }, [scene, camera, framing, onLoad]);

  return (
    <group position={[framing.offsetX, lift, 0]}>
      <Center>
        <primitive object={scene} />
        <directionalLight position={[-10, 10, -10]} intensity={0.08} />
        <directionalLight position={[10, 10, 10]} intensity={0.06} />
        <directionalLight position={[-5, 0, -8]} intensity={0.12} color={0x88ccff} />
        <PointerLight />
      </Center>
    </group>
  );
}
