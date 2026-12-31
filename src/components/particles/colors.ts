type Color = [red: number, green: number, blue: number];

/** Red, green and blue, each from 0 to 1. */
export interface Palette {
  primary: Color;
  secondary: Color;
  /** Share of particles that get the secondary color, from 0 to 1. */
  secondaryRatio: number;
}

/** Pale blue with some brighter blue. */
export const BLUE = {
  primary: [0.8022, 0.8572, 0.8849],
  secondary: [0.4604, 0.6523, 0.8616],
} satisfies Omit<Palette, "secondaryRatio">;

export function createColors(count: number, palette: Palette) {
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const isSecondary = Math.random() < palette.secondaryRatio;

    colors.set(isSecondary ? palette.secondary : palette.primary, i * 3);
  }

  return colors;
}
