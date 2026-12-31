import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, CanvasTexture, type Points } from "three";
import { createColors, type Palette } from "@/components/particles/colors";
import { createDrift } from "@/components/particles/drift";
import { followPoint, toFrames } from "@/components/particles/motion";
import { createSprite, type SpriteStop } from "@/components/particles/sprite";
import { usePointer } from "@/hooks/use-pointer";

const COUNT = 300;
const SPREAD = 8;
const SPEED = 0.08;
const PARALLAX = 0.2;
const FOLLOW_SPEED = 2;

// Three.js tones these down, to the same blues the other pages use
const PALETTE: Palette = {
  primary: [0.533, 0.8, 1],
  secondary: [0.114, 0.306, 0.847],
  secondaryRatio: 0.2,
};

const SPRITE_STOPS: SpriteStop[] = [
  [0, 1],
  [0.3, 0.6],
  [1, 0],
];

/** The same drifting particles as the other pages, but around the statue. */
export function StatueParticles() {
  const pointsRef = useRef<Points>(null);
  const smoothPointer = useRef({ x: 0, y: 0 });
  const pointer = usePointer();

  const { positions, move } = useMemo(() => createDrift(COUNT, SPREAD), []);
  const colors = useMemo(() => createColors(COUNT, PALETTE), []);
  const sprite = useMemo(() => new CanvasTexture(createSprite(SPRITE_STOPS)), []);

  useFrame((_, delta) => {
    const points = pointsRef.current;

    if (!points) {
      return;
    }

    move(SPEED * toFrames(delta));
    points.geometry.attributes.position.needsUpdate = true;

    followPoint(smoothPointer.current, pointer.current, FOLLOW_SPEED, delta);
    points.position.x = smoothPointer.current.x * PARALLAX;
    points.position.y = smoothPointer.current.y * PARALLAX;
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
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
        size={0.015}
        vertexColors
        opacity={0.7}
      />
    </points>
  );
}
