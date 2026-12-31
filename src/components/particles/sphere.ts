import { SimplexNoise } from "three/examples/jsm/math/SimplexNoise.js";

const RADIUS = 1.5;
const PULSE_STRENGTH = 0.01;
const SWIRL_SCALE = 0.3;
const SWIRL_STRENGTH = Math.PI;
const SWIRL_SPEED = 0.05;

type Vector = [x: number, y: number, z: number];

/** A random point on a sphere with a radius of 1. */
function randomAnchor(): Vector {
  const z = 2 * Math.random() - 1;
  const angle = 2 * Math.PI * Math.random();
  const ringRadius = Math.sqrt(1 - z * z);

  return [ringRadius * Math.cos(angle), ringRadius * Math.sin(angle), z];
}

/**
 * Turns a point towards the top or bottom of the sphere, along the shortest path.
 * That path crosses the ring the point sits on, so only its height and ring width change.
 */
function swirlPoint([x, y, z]: Vector, angle: number): Vector {
  const ringRadius = Math.hypot(x, z);

  if (ringRadius === 0) {
    return [0, y * Math.cos(angle), y * Math.sin(angle)];
  }

  const newRingRadius = ringRadius * Math.cos(angle) + y * Math.sin(angle);
  const ringScale = newRingRadius / ringRadius;

  return [
    x * ringScale,
    y * Math.cos(angle) - ringRadius * Math.sin(angle),
    z * ringScale,
  ];
}

/** Particles that swirl over the surface of a sphere. */
export function createSphere(count: number) {
  const noise = new SimplexNoise();
  const anchors = Array.from({ length: count }, randomAnchor);
  const positions = new Float32Array(count * 3);

  /** How far a particle moves in or out. */
  const pulse = ([x, y, z]: Vector, time: number) =>
    noise.noise4d(x + time, y + time, z + time, time) * PULSE_STRENGTH;

  /** How far a particle has turned, in radians. */
  const swirl = ([x, y, z]: Vector, time: number) => {
    const offset = time * SWIRL_SPEED;
    const value = noise.noise4d(
      x * SWIRL_SCALE + offset,
      y * SWIRL_SCALE + offset,
      z * SWIRL_SCALE + offset,
      offset,
    );

    return value * SWIRL_STRENGTH;
  };

  const moveTo = (time: number) => {
    anchors.forEach((anchor, i) => {
      const [x, y, z] = swirlPoint(anchor, swirl(anchor, time));
      const radius = RADIUS + pulse(anchor, time);

      positions[i * 3] = x * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = z * radius;
    });
  };

  return { positions, moveTo };
}
