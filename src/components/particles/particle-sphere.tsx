"use client";

import { useCallback } from "react";
import { BLUE, createColors } from "./colors";
import { followPoint, toFrames } from "./motion";
import { ParticleCanvas, type ParticleScene } from "./particle-canvas";
import { createSphere } from "./sphere";

const SPIN_PER_FRAME = 0.0005;
const TILT_FOLLOW_SPEED = 1.5;
const TILT_STRENGTH = 0.15;

function createScene(count: number): ParticleScene {
  const { positions, moveTo } = createSphere(count);
  const smoothPointer = { x: 0, y: 0 };
  let spin = 0;

  return {
    positions,
    colors: createColors(count, { ...BLUE, secondaryRatio: 0.25 }),
    camera: { distance: 1, fieldOfView: 75 },
    style: {
      size: 0.013,
      opacity: 1,
      minAlpha: 0.2,
      spriteStops: [
        [0, 1],
        [0.2, 1],
        [1, 0],
      ],
    },
    update: ({ time, delta, pointer }) => {
      moveTo(time);
      spin += SPIN_PER_FRAME * toFrames(delta);
      followPoint(smoothPointer, pointer, TILT_FOLLOW_SPEED, delta);

      return {
        tilt: smoothPointer.y * TILT_STRENGTH,
        spin: smoothPointer.x * TILT_STRENGTH + spin,
      };
    },
  };
}

/** The view from inside a slowly turning sphere. */
export function ParticleSphere({ count }: { count: number }) {
  const createSphereScene = useCallback(() => createScene(count), [count]);

  return <ParticleCanvas createScene={createSphereScene} />;
}
