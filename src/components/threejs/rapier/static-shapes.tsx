import { useState } from "react";
import { animated, useSpring } from "@react-spring/three";
import { RigidBody } from "@react-three/rapier";
import { config } from "./utils/config";

type Vector = [number, number, number];
type ShapeType = "box" | "sphere" | "pyramid" | "cylinder";

interface Shape {
  position: Vector;
  rotation: Vector;
  type: ShapeType;
}

const SIZE = 2;
const START_HEIGHT = 20;
const DELAY_STEP = 80;
const SPRING = { mass: 1, tension: 120, friction: 18 };

const shapes: Shape[] = [
  { position: [-6, -4, -6], rotation: [0.2, 0.3, 0.1], type: "box" },
  { position: [6, -4, -6], rotation: [0.4, 0.1, 0.2], type: "sphere" },
  { position: [-6, -4, 6], rotation: [0.1, 0.4, 0.3], type: "pyramid" },
  { position: [6, -4, 6], rotation: [0.3, 0.2, 0.4], type: "cylinder" },
  { position: [-7, 2, -7], rotation: [0.4, 0.1, 0.2], type: "sphere" },
  { position: [7, 3, -7], rotation: [0.1, 0.4, 0.3], type: "pyramid" },
  { position: [-7, 2, 7], rotation: [0.3, 0.2, 0.4], type: "cylinder" },
  { position: [7, 0, 7], rotation: [0.2, 0.3, 0.1], type: "box" },
];

function ShapeGeometry({ type }: { type: ShapeType }) {
  switch (type) {
    case "box":
      return <boxGeometry args={[SIZE, SIZE, SIZE]} />;
    case "cylinder":
      return <cylinderGeometry args={[SIZE / 2, SIZE / 2, SIZE * 2, 32]} />;
    case "sphere":
      return <sphereGeometry args={[SIZE / 1.5, 32, 32]} />;
    case "pyramid":
      return <coneGeometry args={[SIZE / 1.5, SIZE * 2, 4]} />;
  }
}

/** A shape the balls can bounce off. */
function SolidShape({ shape }: { shape: Shape }) {
  return (
    <RigidBody
      type="fixed"
      position={shape.position}
      rotation={shape.rotation}
      colliders="cuboid"
      friction={1}
      restitution={0.2}
      density={1}
    >
      <mesh material={config.materials.shapes}>
        <ShapeGeometry type={shape.type} />
      </mesh>
    </RigidBody>
  );
}

interface AnimatedShapeProps {
  shape: Shape;
  delay: number;
  animateIn: boolean;
}

/** Drops into place, then becomes solid. */
function AnimatedShape({ shape, delay, animateIn }: AnimatedShapeProps) {
  const [hasLanded, setHasLanded] = useState(false);

  const [x, , z] = shape.position;
  const start: Vector = [x, START_HEIGHT, z];

  const { position } = useSpring({
    from: { position: start },
    to: { position: animateIn ? shape.position : start },
    config: SPRING,
    delay,
    onRest: () => setHasLanded(true),
  });

  if (hasLanded || !animateIn) {
    return <SolidShape shape={shape} />;
  }

  return (
    <animated.mesh
      // Spring values are missing from the types of animated.mesh
      position={position as unknown as Vector}
      rotation={shape.rotation}
      material={config.materials.shapes}
    >
      <ShapeGeometry type={shape.type} />
    </animated.mesh>
  );
}

export function StaticShapes({ animateIn = true }: { animateIn?: boolean }) {
  return shapes.map((shape, index) => (
    <AnimatedShape
      key={index}
      shape={shape}
      delay={index * DELAY_STEP}
      animateIn={animateIn}
    />
  ));
}
