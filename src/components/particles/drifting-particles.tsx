import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Points } from "three";
import { usePointer } from "@/hooks/use-pointer";
import { createColors, type Palette } from "./colors";
import { createDrift } from "./drift";
import { followPoint, toFrames } from "./motion";
import { ParticleCloud, type ParticleStyle } from "./particle-cloud";
import type { SpriteStop } from "./sprite";

const FOLLOW_SPEED = 2;

const SPRITE_STOPS: SpriteStop[] = [
  [0, 1],
  [0.3, 0.6],
  [1, 0],
];

interface DriftingParticlesProps {
  count: number;
  /** Width and height of the box they float through. */
  spread: number;
  speed: number;
  /** How far they move with the mouse. */
  parallax: number;
  size: number;
  /** Keep this stable, since new colors start over. */
  palette: Palette;
}

/** Dots that float around slowly, and lean towards the mouse. */
export function DriftingParticles({
  count,
  spread,
  speed,
  parallax,
  size,
  palette,
}: DriftingParticlesProps) {
  const pointsRef = useRef<Points>(null);
  const smoothPointer = useRef({ x: 0, y: 0 });
  const pointer = usePointer();

  const { positions, move } = useMemo(() => createDrift(count, spread), [count, spread]);
  const colors = useMemo(() => createColors(count, palette), [count, palette]);
  const style = useMemo<ParticleStyle>(
    () => ({ size, opacity: 0.7, minAlpha: 0.01, spriteStops: SPRITE_STOPS }),
    [size],
  );

  useFrame((_, delta) => {
    const points = pointsRef.current;

    if (!points) {
      return;
    }

    move(speed * toFrames(delta));
    points.geometry.attributes.position.needsUpdate = true;

    followPoint(smoothPointer.current, pointer.current, FOLLOW_SPEED, delta);
    points.position.x = smoothPointer.current.x * parallax;
    points.position.y = smoothPointer.current.y * parallax;
  });

  return (
    <ParticleCloud ref={pointsRef} positions={positions} colors={colors} style={style} />
  );
}
