"use client";

import { useFrame } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import { easing } from "maath";
import { useMemo, useRef } from "react";
import { Vector3, PointLight as ThreePointLight } from "three";
import { Sphere } from "@react-three/drei";
import { config } from "./utils/config";

const PARKED: [number, number, number] = [0, -12, 0];

export function PointerBall({ color = "primary" }: { color?: "primary" | "secondary" }) {
  // Waits below the view until the mouse first moves, so it never covers the text.
  const vec = useMemo(() => new Vector3(...PARKED), []);
  const ref = useRef<any>(null);
  const lightRef = useRef<ThreePointLight>(null);

  useFrame(({ mouse, viewport }, delta) => {
    if (!ref.current) return;

    const moved = mouse.x !== 0 || mouse.y !== 0;

    easing.damp3(
      vec,
      moved
        ? [(mouse.x * viewport.width) / 2, (mouse.y * viewport.height) / 2, 0]
        : PARKED,
      0.1,
      delta,
      Infinity,
    );

    ref.current.setNextKinematicTranslation(vec);
  });

  useFrame((state) => {
    if (!lightRef.current) {
      return;
    }

    // Pulse the light intensity between 5 and 20
    const time = state.clock.getElapsedTime();
    lightRef.current.intensity = 12.5 + Math.sin(time * 3) * 7.5;
  });

  return (
    <RigidBody
      type="kinematicPosition"
      ref={ref}
      position={PARKED}
      colliders="ball"
      friction={1}
      restitution={0.5}
      density={1}
    >
      <Sphere
        material={
          color === "primary" ? config.materials.primary : config.materials.secondary
        }
        args={[0.6, 32, 32]}
      />
      <primitive
        ref={lightRef}
        object={
          new ThreePointLight(
            color === "primary"
              ? config.materials.primary.color
              : config.materials.secondary.color,
            10,
            10,
            2,
          )
        }
      />
    </RigidBody>
  );
}
