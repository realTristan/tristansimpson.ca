"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Points } from "three";
import { usePointer } from "@/hooks/use-pointer";
import { BLUE, createColors, type Palette } from "./colors";
import { followPoint, toFrames } from "./motion";
import { ParticleCanvas } from "./particle-canvas";
import { ParticleCloud, type ParticleStyle } from "./particle-cloud";
import { createSphere } from "./sphere";

const SPIN_PER_FRAME = 0.0005;
const TILT_FOLLOW_SPEED = 1.5;
const TILT_STRENGTH = 0.15;

const PALETTE: Palette = { ...BLUE, secondaryRatio: 0.25 };

const STYLE: ParticleStyle = {
  size: 0.013,
  opacity: 1,
  minAlpha: 0.2,
  spriteStops: [
    [0, 1],
    [0.2, 1],
    [1, 0],
  ],
};

function Sphere({ count }: { count: number }) {
  const pointsRef = useRef<Points>(null);
  const smoothPointer = useRef({ x: 0, y: 0 });
  const spin = useRef(0);
  const pointer = usePointer();

  const { positions, moveTo } = useMemo(() => createSphere(count), [count]);
  const colors = useMemo(() => createColors(count, PALETTE), [count]);

  useFrame(({ clock }, delta) => {
    const points = pointsRef.current;

    if (!points) {
      return;
    }

    moveTo(clock.elapsedTime);
    points.geometry.attributes.position.needsUpdate = true;

    spin.current += SPIN_PER_FRAME * toFrames(delta);
    followPoint(smoothPointer.current, pointer.current, TILT_FOLLOW_SPEED, delta);
    points.rotation.x = smoothPointer.current.y * TILT_STRENGTH;
    points.rotation.y = smoothPointer.current.x * TILT_STRENGTH + spin.current;
  });

  return (
    <ParticleCloud ref={pointsRef} positions={positions} colors={colors} style={STYLE} />
  );
}

/** The view from inside a slowly turning sphere. */
export default function ParticleSphere({ count }: { count: number }) {
  return (
    <ParticleCanvas cameraDistance={1} fieldOfView={75}>
      <Sphere count={count} />
    </ParticleCanvas>
  );
}
