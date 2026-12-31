import type { InstancedRigidBodyProps } from "@react-three/rapier";
import { MathUtils, Vector3 } from "three";

const SPREAD = 300;

const randomOffset = () => MathUtils.randFloatSpread(SPREAD);

function createInstance(index: number): InstancedRigidBodyProps {
  return {
    key: `sphere-${index}`,
    position: new Vector3(randomOffset(), randomOffset(), randomOffset()),
    rotation: [Math.random(), Math.random(), Math.random()],
  };
}

export function generateSphereInstances(amount: number) {
  return Array.from({ length: amount }, (_, index) => createInstance(index));
}
