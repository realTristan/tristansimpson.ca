"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdditiveBlending, Vector3, type Group, type Points } from "three";
import { SimplexNoise } from "three/examples/jsm/math/SimplexNoise.js";
import { usePrefersReducedMotion } from "@/hooks/use-mobile";
import { usePointer } from "@/hooks/use-pointer";
import { createColors, createSprite, followPoint } from "./shared/particles";

const COLORS = {
  color: "#88ccff",
  secondaryColor: "#1d4ed8",
  secondaryRatio: 0.25,
};
const SPRITE_STOPS: [number, number][] = [
  [0, 1],
  [0.2, 1],
  [1, 0],
];

const RADIUS = 1.5;
const PARTICLE_SIZE = 0.013;
const PULSE_STRENGTH = 0.01;
const SWIRL_SCALE = 0.3;
const SWIRL_STRENGTH = Math.PI;
const SWIRL_SPEED = 0.05;
const SPIN_PER_FRAME = 0.0005;

const TILT_FOLLOW_SPEED = 1.5;
const TILT_STRENGTH = 0.15;

const UP = new Vector3(0, 1, 0);
const PARALLEL_THRESHOLD = 1e-6;

interface Particle {
  /** Where the particle belongs on a sphere with a radius of 1. */
  anchor: Vector3;
  /** What the particle swirls around. */
  axis: Vector3;
}

function randomPointOnSphere() {
  const z = 2 * Math.random() - 1;
  const angle = 2 * Math.PI * Math.random();
  const ringRadius = Math.sqrt(1 - z * z);

  return new Vector3(ringRadius * Math.cos(angle), ringRadius * Math.sin(angle), z);
}

function perpendicularAxis(anchor: Vector3) {
  const axis = new Vector3().crossVectors(UP, anchor);
  const isParallel = axis.lengthSq() < PARALLEL_THRESHOLD;

  return isParallel ? new Vector3(1, 0, 0) : axis.normalize();
}

function createParticles(count: number): Particle[] {
  return Array.from({ length: count }, () => {
    const anchor = randomPointOnSphere();

    return { anchor, axis: perpendicularAxis(anchor) };
  });
}

function createPositions(particles: Particle[]) {
  const positions = new Float32Array(particles.length * 3);

  particles.forEach(({ anchor }, i) => {
    positions.set([anchor.x * RADIUS, anchor.y * RADIUS, anchor.z * RADIUS], i * 3);
  });

  return positions;
}

/** How far a particle moves in or out. */
function pulse(noise: SimplexNoise, { x, y, z }: Vector3, time: number) {
  return noise.noise4d(x + time, y + time, z + time, time) * PULSE_STRENGTH;
}

/** How far a particle has turned around its axis. */
function swirl(noise: SimplexNoise, { x, y, z }: Vector3, time: number) {
  const offset = time * SWIRL_SPEED;
  const value = noise.noise4d(
    x * SWIRL_SCALE + offset,
    y * SWIRL_SCALE + offset,
    z * SWIRL_SCALE + offset,
    offset,
  );

  return value * SWIRL_STRENGTH;
}

const nextPosition = new Vector3();

function moveParticles(
  positions: Float32Array,
  particles: Particle[],
  noise: SimplexNoise,
  time: number,
) {
  particles.forEach(({ anchor, axis }, i) => {
    nextPosition
      .copy(anchor)
      .applyAxisAngle(axis, swirl(noise, anchor, time))
      .multiplyScalar(RADIUS + pulse(noise, anchor, time))
      .toArray(positions, i * 3);
  });
}

function ParticleSphere({ count }: { count: number }) {
  const pointsRef = useRef<Points>(null);

  const noise = useMemo(() => new SimplexNoise(), []);
  const sprite = useMemo(() => createSprite(SPRITE_STOPS), []);
  const particles = useMemo(() => createParticles(count), [count]);
  const positions = useMemo(() => createPositions(particles), [particles]);
  const colors = useMemo(() => createColors(count, COLORS), [count]);

  useFrame(({ clock }) => {
    const points = pointsRef.current;

    if (!points) {
      return;
    }

    moveParticles(positions, particles, noise, clock.getElapsedTime());
    points.geometry.attributes.position.needsUpdate = true;
    points.rotation.y += SPIN_PER_FRAME;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        alphaTest={0.2}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        sizeAttenuation
        size={PARTICLE_SIZE}
        vertexColors
      />
    </points>
  );
}

/** Tilts its children towards the mouse. */
function MouseTiltGroup({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<Group>(null);
  const pointer = usePointer();
  const smoothPointer = useRef({ x: 0, y: 0 });

  useFrame((_, delta) => {
    const group = groupRef.current;

    if (!group) {
      return;
    }

    followPoint(smoothPointer.current, pointer.current, TILT_FOLLOW_SPEED, delta);
    group.rotation.x = smoothPointer.current.y * TILT_STRENGTH;
    group.rotation.y = smoothPointer.current.x * TILT_STRENGTH;
  });

  return <group ref={groupRef}>{children}</group>;
}

export default function ParticleSphereScene({ count }: { count: number }) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        dpr={[1, 1.5]}
        frameloop={reducedMotion ? "demand" : "always"}
      >
        <ambientLight intensity={0.2} />
        <MouseTiltGroup>
          <ParticleSphere count={count} />
        </MouseTiltGroup>
      </Canvas>
    </div>
  );
}
