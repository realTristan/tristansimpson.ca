import { CanvasTexture, Color, SRGBColorSpace } from "three";

const SPRITE_SIZE = 64;

/** Longest step an animation takes, so nothing jumps after a slow frame. */
export const MAX_FRAME_TIME = 0.1;

export interface Point {
  x: number;
  y: number;
}

/** Moves current towards target. Higher speeds catch up sooner. */
export function followPoint(current: Point, target: Point, speed: number, delta: number) {
  const step = speed * Math.min(delta, MAX_FRAME_TIME);

  current.x += (target.x - current.x) * step;
  current.y += (target.y - current.y) * step;
}

/** A soft white circle. Each stop is [distance from the centre, opacity]. */
export function createSprite(stops: [number, number][]) {
  const canvas = document.createElement("canvas");
  canvas.width = SPRITE_SIZE;
  canvas.height = SPRITE_SIZE;

  const context = canvas.getContext("2d")!;
  const center = SPRITE_SIZE / 2;
  const gradient = context.createRadialGradient(
    center,
    center,
    0,
    center,
    center,
    center,
  );

  for (const [offset, opacity] of stops) {
    gradient.addColorStop(offset, `rgba(255,255,255,${opacity})`);
  }

  context.fillStyle = gradient;
  context.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);

  return new CanvasTexture(canvas);
}

interface ParticleColors {
  color: string;
  secondaryColor: string;
  /** Share of particles that get the secondary color, from 0 to 1. */
  secondaryRatio: number;
}

export function createColors(
  count: number,
  { color, secondaryColor, secondaryRatio }: ParticleColors,
) {
  const primary = readColor(color);
  const secondary = readColor(secondaryColor);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const isSecondary = Math.random() < secondaryRatio;

    colors.set(isSecondary ? secondary : primary, i * 3);
  }

  return colors;
}

/** The hex channels as they are, without converting them to linear light. */
function readColor(hex: string): [number, number, number] {
  const { r, g, b } = new Color(hex).getRGB({ r: 0, g: 0, b: 0 }, SRGBColorSpace);

  return [r, g, b];
}
