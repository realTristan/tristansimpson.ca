const DRIFT = 0.02;
const DEPTH_DRIFT = 0.01;

/** A random number between -range / 2 and range / 2. */
const randomWithin = (range: number) => (Math.random() - 0.5) * range;

/** Fills an array with one random [x, y, z] per particle. */
function createPoints(count: number, [x, y, z]: [number, number, number]) {
  const points = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    points.set([randomWithin(x), randomWithin(y), randomWithin(z)], i * 3);
  }

  return points;
}

/** Brings a particle that left on one side back in on the other. */
function wrap(value: number, limit: number) {
  if (value > limit) {
    return -limit;
  }

  if (value < -limit) {
    return limit;
  }

  return value;
}

/** Particles that float slowly through a box. */
export function createDrift(count: number, spread: number) {
  const depth = spread / 2;
  const positions = createPoints(count, [spread, spread, depth]);
  const velocities = createPoints(count, [DRIFT, DRIFT, DEPTH_DRIFT]);

  const move = (step: number) => {
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] = wrap(positions[i] + velocities[i] * step, spread / 2);
      positions[i + 1] = wrap(positions[i + 1] + velocities[i + 1] * step, spread / 2);
      positions[i + 2] = wrap(positions[i + 2] + velocities[i + 2] * step, depth / 2);
    }
  };

  return { positions, move };
}
