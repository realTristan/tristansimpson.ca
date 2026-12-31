"use client";

import { BLUE, type Palette } from "./colors";
import { DriftingParticles } from "./drifting-particles";
import { ParticleCanvas } from "./particle-canvas";

const PALETTE: Palette = { ...BLUE, secondaryRatio: 0.2 };

/** The background of every page without a scene of its own. */
export default function AmbientParticles() {
  return (
    <ParticleCanvas cameraDistance={6} fieldOfView={50}>
      <DriftingParticles
        count={600}
        spread={12}
        speed={0.15}
        parallax={0.4}
        size={0.025}
        palette={PALETTE}
      />
    </ParticleCanvas>
  );
}
