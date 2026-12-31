import { useEffect, useMemo } from "react";
import { AdditiveBlending, CanvasTexture, type Points } from "three";
import { createSprite, type SpriteStop } from "./sprite";

export interface ParticleStyle {
  size: number;
  opacity: number;
  /** Anything fainter than this isn't drawn. */
  minAlpha: number;
  spriteStops: SpriteStop[];
}

interface ParticleCloudProps {
  ref: React.Ref<Points>;
  positions: Float32Array;
  colors: Float32Array;
  style: ParticleStyle;
}

/** Glowing dots. Where they overlap, they add up to a brighter glow. */
export function ParticleCloud({ ref, positions, colors, style }: ParticleCloudProps) {
  const { size, opacity, minAlpha, spriteStops } = style;
  const sprite = useMemo(
    () => new CanvasTexture(createSprite(spriteStops)),
    [spriteStops],
  );

  useEffect(() => {
    return () => sprite.dispose();
  }, [sprite]);

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        size={size}
        opacity={opacity}
        alphaTest={minAlpha}
        blending={AdditiveBlending}
        depthWrite={false}
        transparent
        vertexColors
      />
    </points>
  );
}
