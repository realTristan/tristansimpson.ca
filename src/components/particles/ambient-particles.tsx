"use client";

import { BLUE, createColors } from "./colors";
import { createDrift } from "./drift";
import { followPoint, toFrames } from "./motion";
import { ParticleCanvas, type ParticleScene } from "./particle-canvas";

const COUNT = 600;
const SPREAD = 12;
const SPEED = 0.15;
const PARALLAX = 0.4;
const FOLLOW_SPEED = 2;

function createScene(): ParticleScene {
  const { positions, move } = createDrift(COUNT, SPREAD);
  const smoothPointer = { x: 0, y: 0 };

  return {
    positions,
    colors: createColors(COUNT, { ...BLUE, secondaryRatio: 0.2 }),
    camera: { distance: 6, fieldOfView: 50 },
    style: {
      size: 0.025,
      opacity: 0.7,
      minAlpha: 0.01,
      spriteStops: [
        [0, 1],
        [0.3, 0.6],
        [1, 0],
      ],
    },
    update: ({ delta, pointer }) => {
      move(SPEED * toFrames(delta));
      followPoint(smoothPointer, pointer, FOLLOW_SPEED, delta);

      return { x: smoothPointer.x * PARALLAX, y: smoothPointer.y * PARALLAX };
    },
  };
}

export function AmbientParticles() {
  return <ParticleCanvas createScene={createScene} />;
}
