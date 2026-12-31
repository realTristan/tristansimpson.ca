import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { InstancedRigidBodies, type RapierRigidBody } from "@react-three/rapier";
import { Vector3 } from "three";
import { MAX_FRAME_TIME } from "@/components/particles/motion";
import { config } from "./utils/config";
import { generateSphereInstances } from "./utils/generate-sphere-instances";

const PULL_STRENGTH = 400;

const impulse = new Vector3();

function pullToCenter(sphere: RapierRigidBody, delta: number) {
  impulse
    .copy(sphere.translation())
    .normalize()
    .multiplyScalar(-PULL_STRENGTH * delta);

  sphere.applyImpulse(impulse, true);
}

export function RapierRigidBodies() {
  const bodiesRef = useRef<RapierRigidBody[]>(null);
  const instances = useMemo(
    () => generateSphereInstances(config.numberOfSphereInstances),
    [],
  );

  useFrame((_, delta) => {
    // The first frame after switching tabs can be minutes long, and would fling them away
    const step = Math.min(delta, MAX_FRAME_TIME);

    bodiesRef.current?.forEach((sphere) => pullToCenter(sphere, step));
  });

  return (
    <InstancedRigidBodies
      ref={bodiesRef}
      linearDamping={0.65}
      angularDamping={0.95}
      instances={instances}
    >
      <instancedMesh
        args={[undefined, undefined, config.numberOfSphereInstances]}
        material={config.materials.ball}
        castShadow
      >
        <sphereGeometry args={[0.8, 32, 32]} />
      </instancedMesh>
    </InstancedRigidBodies>
  );
}
