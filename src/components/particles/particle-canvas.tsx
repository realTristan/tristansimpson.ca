"use client";

import { useEffect, useRef } from "react";
import { SceneBoundary } from "@/components/scene-boundary";
import { usePrefersReducedMotion } from "@/hooks/use-mobile";
import { usePointer } from "@/hooks/use-pointer";
import type { Point } from "./motion";
import {
  ParticleRenderer,
  type Camera,
  type ParticleStyle,
  type Placement,
} from "./particle-renderer";

export interface Frame {
  /** Seconds since the animation started. */
  time: number;
  /** Seconds since the last frame. */
  delta: number;
  pointer: Point;
}

export interface ParticleScene {
  positions: Float32Array;
  colors: Float32Array;
  style: ParticleStyle;
  camera: Camera;
  /** Moves the particles, and returns where the whole cloud sits. */
  update: (frame: Frame) => Placement;
}

/** Runs onFrame until the returned function is called. */
function startLoop(onFrame: (time: number, delta: number) => void) {
  const start = performance.now();
  let previous = start;
  let request = 0;

  const tick = (now: number) => {
    // The first frame can be stamped slightly before the loop started
    const time = Math.max(now - start, 0) / 1000;
    const delta = Math.max(now - previous, 0) / 1000;
    previous = now;

    onFrame(time, delta);
    request = requestAnimationFrame(tick);
  };

  request = requestAnimationFrame(tick);

  return () => cancelAnimationFrame(request);
}

interface ParticleCanvasProps {
  /** Keep this stable, since a new function starts a new scene. */
  createScene: () => ParticleScene;
}

function Particles({ createScene }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = usePointer();
  const reducedMotion = Boolean(usePrefersReducedMotion());

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl2");

    // The particles are decoration, so the page carries on without WebGL
    if (!canvas || !gl) {
      return;
    }

    const scene = createScene();

    // The browser can take the context away at any time. It comes back in the handler below
    const createRenderer = () =>
      gl.isContextLost()
        ? undefined
        : new ParticleRenderer(canvas, gl, scene.style, scene.camera, scene.colors);

    let renderer = createRenderer();
    let placement: Placement = {};

    const redraw = () => renderer?.draw(scene.positions, placement);

    const drawFrame = (time: number, delta: number) => {
      placement = scene.update({ time, delta, pointer: pointer.current });
      redraw();
    };

    const resizeObserver = new ResizeObserver(() => {
      renderer?.resize();
      redraw();
    });

    const handleContextLost = (event: Event) => event.preventDefault();

    const handleContextRestored = () => {
      renderer = createRenderer();
      redraw();
    };

    drawFrame(0, 0);
    resizeObserver.observe(canvas);
    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    const stopLoop = reducedMotion ? undefined : startLoop(drawFrame);

    return () => {
      stopLoop?.();
      renderer?.dispose();
      resizeObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
    };
  }, [createScene, pointer, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

/** Fills the screen with particles, behind the page. */
export function ParticleCanvas(props: ParticleCanvasProps) {
  return (
    <SceneBoundary>
      <Particles {...props} />
    </SceneBoundary>
  );
}
