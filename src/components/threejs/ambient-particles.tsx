"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdditiveBlending, type Points } from "three";
import { usePrefersReducedMotion } from "@/hooks/use-mobile";
import { usePointer } from "@/hooks/use-pointer";
import { createColors, createSprite, followPoint } from "./shared/particles";

const SPRITE_STOPS: [number, number][] = [
  [0, 1],
  [0.3, 0.6],
  [1, 0],
];
const DRIFT = 0.02;
const DEPTH_DRIFT = 0.01;
const FOLLOW_SPEED = 2;

interface AmbientParticlesInnerProps {
  count?: number;
  spread?: number;
  size?: number;
  color?: string;
  secondaryColor?: string;
  secondaryRatio?: number;
  speed?: number;
  parallaxStrength?: number;
}

/** A random number between -range / 2 and range / 2. */
const randomWithin = (range: number) => (Math.random() - 0.5) * range;

function createPositions(count: number, spread: number) {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const position = [
      randomWithin(spread),
      randomWithin(spread),
      randomWithin(spread / 2),
    ];

    positions.set(position, i * 3);
  }

  return positions;
}

function createVelocities(count: number) {
  const velocities = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const velocity = [
      randomWithin(DRIFT),
      randomWithin(DRIFT),
      randomWithin(DEPTH_DRIFT),
    ];

    velocities.set(velocity, i * 3);
  }

  return velocities;
}

/** Brings a particle that left on one side back in on the other. */
function wrap(value: number, limit: number) {
  if (value > limit) {
    return -limit;
  }

  if (value < -limit) {
    return limit;
  }

  return value;
}

function moveParticles(
  positions: Float32Array,
  velocities: Float32Array,
  speed: number,
  limit: number,
) {
  for (let i = 0; i < positions.length; i += 3) {
    positions[i] = wrap(positions[i] + velocities[i] * speed, limit);
    positions[i + 1] = wrap(positions[i + 1] + velocities[i + 1] * speed, limit);
    positions[i + 2] += velocities[i + 2] * speed;
  }
}

export function AmbientParticlesInner({
  count = 600,
  spread = 12,
  size = 0.025,
  color = "#88ccff",
  secondaryColor = "#1d4ed8",
  secondaryRatio = 0.2,
  speed = 0.15,
  parallaxStrength = 0.4,
}: AmbientParticlesInnerProps) {
  const pointsRef = useRef<Points>(null);
  const pointer = usePointer();
  const smoothPointer = useRef({ x: 0, y: 0 });

  const sprite = useMemo(() => createSprite(SPRITE_STOPS), []);
  const positions = useMemo(() => createPositions(count, spread), [count, spread]);
  const velocities = useMemo(() => createVelocities(count), [count]);
  const colors = useMemo(
    () => createColors(count, { color, secondaryColor, secondaryRatio }),
    [count, color, secondaryColor, secondaryRatio],
  );

  useFrame((_, delta) => {
    const points = pointsRef.current;

    if (!points) {
      return;
    }

    moveParticles(positions, velocities, speed, spread / 2);
    points.geometry.attributes.position.needsUpdate = true;

    followPoint(smoothPointer.current, pointer.current, FOLLOW_SPEED, delta);
    points.position.x = smoothPointer.current.x * parallaxStrength;
    points.position.y = smoothPointer.current.y * parallaxStrength;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        alphaTest={0.01}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        sizeAttenuation
        size={size}
        vertexColors
        opacity={0.7}
      />
    </points>
  );
}

interface AmbientParticlesProps extends AmbientParticlesInnerProps {
  className?: string;
}

export default function AmbientParticlesScene({
  className = "pointer-events-none fixed inset-0 z-0",
  ...props
}: AmbientParticlesProps) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div aria-hidden="true" className={className}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        frameloop={reducedMotion ? "demand" : "always"}
      >
        <AmbientParticlesInner {...props} />
      </Canvas>
    </div>
  );
}
