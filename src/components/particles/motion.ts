/** Longest step an animation takes, so nothing jumps after a slow frame. */
export const MAX_FRAME_TIME = 0.1;

/** Speeds are written per frame at this rate, and scaled to the real one. */
export const FRAMES_PER_SECOND = 60;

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

/** How many 60 fps frames fit in this step, so every screen shows the same speed. */
export function toFrames(delta: number) {
  return Math.min(delta, MAX_FRAME_TIME) * FRAMES_PER_SECOND;
}
