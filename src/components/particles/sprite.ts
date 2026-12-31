const SPRITE_SIZE = 64;

/** Distance from the centre and opacity there, both from 0 to 1. */
export type SpriteStop = [distance: number, opacity: number];

/** A soft white circle. */
export function createSprite(stops: SpriteStop[]) {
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

  for (const [distance, opacity] of stops) {
    gradient.addColorStop(distance, `rgba(255, 255, 255, ${opacity})`);
  }

  context.fillStyle = gradient;
  context.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);

  return canvas;
}
