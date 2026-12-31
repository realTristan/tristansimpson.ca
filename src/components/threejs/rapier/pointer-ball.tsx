"use client";

import { useMemo, useRef } from "react";
import { Sphere } from "@react-three/drei";
import { useFrame, type RootState } from "@react-three/fiber";
import { RigidBody, type RapierRigidBody } from "@react-three/rapier";
import { easing } from "maath";
import { Vector3, type PointLight } from "three";
import { config } from "./utils/config";

type Position = [number, number, number];

/** Below the view, where the ball waits so it never covers the text. */
const PARKED: Position = [0, -12, 0];
const FOLLOW_TIME = 0.1;

const LIGHT_INTENSITY = 12.5;
const LIGHT_PULSE = 7.5;
const LIGHT_PULSE_SPEED = 3;

/** Under the mouse, or parked until the mouse first moves. */
function getTarget({ mouse, viewport }: RootState): Position {
  const hasMoved = mouse.x !== 0 || mouse.y !== 0;

  if (!hasMoved) {
    return PARKED;
  }

  return [(mouse.x * viewport.width) / 2, (mouse.y * viewport.height) / 2, 0];
}

function PulsingLight({ color }: { color: PointLight["color"] }) {
  const lightRef = useRef<PointLight>(null);

  useFrame(({ clock }) => {
    if (!lightRef.current) {
      return;
    }

    const wave = Math.sin(clock.getElapsedTime() * LIGHT_PULSE_SPEED);
    lightRef.current.intensity = LIGHT_INTENSITY + wave * LIGHT_PULSE;
  });

  return <pointLight ref={lightRef} color={color} distance={10} decay={2} />;
}

export function PointerBall({ color = "primary" }: { color?: "primary" | "secondary" }) {
  const position = useMemo(() => new Vector3(...PARKED), []);
  const bodyRef = useRef<RapierRigidBody>(null);
  const material = config.materials[color];

  useFrame((state, delta) => {
    if (!bodyRef.current) {
      return;
    }

    easing.damp3(position, getTarget(state), FOLLOW_TIME, delta, Infinity);
    bodyRef.current.setNextKinematicTranslation(position);
  });

  return (
    <RigidBody
      type="kinematicPosition"
      ref={bodyRef}
      position={PARKED}
      colliders="ball"
      friction={1}
      restitution={0.5}
      density={1}
    >
      <Sphere material={material} args={[0.6, 32, 32]} />
      <PulsingLight color={material.color} />
    </RigidBody>
  );
}
