'use client';

import { useFrame } from '@react-three/fiber';
import { type RefObject, useMemo } from 'react';
import type * as THREE from 'three';
import { MATERIAL_DEFAULTS } from '@/lib/constants/hero';
import { createZGeometry } from '@/lib/three-utils';

interface ZMarkProps {
  groupRef: RefObject<THREE.Group | null>;
  materialRef: RefObject<THREE.MeshPhysicalMaterial | null>;
}

export const ZMark = ({ groupRef, materialRef }: ZMarkProps) => {
  const geometry = useMemo(() => createZGeometry(), []);

  useFrame((_, delta) => {
    const group = groupRef.current;
    const material = materialRef.current;
    if (!group || !material) return;
    if (material.opacity > 0.001) {
      group.rotation.y += delta * 0.4;
    }
  });

  return (
    // TEMP: Z mark hidden because morph timeline is broken (Suspense/useEffect
    // timing issue with useGLTF). When morph is fixed, restore visible={true}.
    <group ref={groupRef} visible={false}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          ref={materialRef}
          color={MATERIAL_DEFAULTS.steel.color}
          metalness={MATERIAL_DEFAULTS.steel.metalness}
          roughness={MATERIAL_DEFAULTS.steel.roughness}
          clearcoat={MATERIAL_DEFAULTS.steel.clearcoat}
          clearcoatRoughness={MATERIAL_DEFAULTS.steel.clearcoatRoughness}
          envMapIntensity={MATERIAL_DEFAULTS.steel.envMapIntensity}
          transparent
          opacity={0}
        />
      </mesh>
    </group>
  );
};
