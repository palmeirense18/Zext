'use client';

import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { type RefObject, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { ParallaxRef } from '@/hooks/useMouseParallax';
import { FLOAT, MATERIAL_DEFAULTS, PARALLAX, RAZOR_FINAL_POSE } from '@/lib/constants/hero';

useGLTF.preload('/models/razor.glb');

type PhysicalMaterial = THREE.MeshPhysicalMaterial;

const isLikelyPin = (mesh: THREE.Mesh): boolean => {
  const name = mesh.name.toLowerCase();
  return name.includes('pin') || name.includes('pivot') || name.includes('rivet');
};

const isLikelySteel = (mesh: THREE.Mesh): boolean => {
  const name = mesh.name.toLowerCase();
  if (name.includes('blade') || name.includes('lamin') || name.includes('steel')) return true;
  if (
    name.includes('handle') ||
    name.includes('cabo') ||
    name.includes('horn') ||
    name.includes('grip')
  )
    return false;
  if (isLikelyPin(mesh)) return false;
  const mat = (Array.isArray(mesh.material) ? mesh.material[0] : mesh.material) as
    | THREE.MeshStandardMaterial
    | undefined;
  if (mat && 'metalness' in mat && (mat.metalness ?? 0) > 0.5) return true;
  return false;
};

interface RazorProps {
  groupRef: RefObject<THREE.Group | null>;
  materialsRef: RefObject<PhysicalMaterial[]>;
  freeMotionRef: RefObject<boolean>;
  parallaxRef: ParallaxRef;
  onReady: () => void;
}

export const Razor = ({
  groupRef,
  materialsRef,
  freeMotionRef,
  parallaxRef,
  onReady,
}: RazorProps) => {
  const floatGroupRef = useRef<THREE.Group>(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  const { scene } = useGLTF('/models/razor.glb');
  const cloned = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    materialsRef.current = [];
    cloned.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      obj.castShadow = false;
      obj.receiveShadow = false;
      const presetSource = isLikelyPin(obj)
        ? MATERIAL_DEFAULTS.pin
        : isLikelySteel(obj)
          ? MATERIAL_DEFAULTS.steel
          : MATERIAL_DEFAULTS.horn;
      const next = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(presetSource.color),
        metalness: presetSource.metalness,
        roughness: presetSource.roughness,
        envMapIntensity: presetSource.envMapIntensity,
        transparent: true,
        opacity: 0,
      });
      if ('clearcoat' in presetSource) {
        next.clearcoat = presetSource.clearcoat;
        next.clearcoatRoughness = presetSource.clearcoatRoughness;
      }
      obj.material = next;
      materialsRef.current.push(next);
    });
    onReadyRef.current();
  }, [cloned, materialsRef]);

  useFrame((state) => {
    const floatGroup = floatGroupRef.current;
    if (!floatGroup || !freeMotionRef.current) return;
    const elapsed = state.clock.elapsedTime;
    floatGroup.position.y = Math.sin(elapsed * FLOAT.frequencyHz * Math.PI * 2) * FLOAT.amplitudeY;

    const target = parallaxRef.current;
    const targetRotY = target.x * PARALLAX.rotationYRange;
    const targetRotX = target.y * PARALLAX.rotationXRange;
    floatGroup.rotation.y += (targetRotY - floatGroup.rotation.y) * PARALLAX.lerp;
    floatGroup.rotation.x += (targetRotX - floatGroup.rotation.x) * PARALLAX.lerp;
  });

  return (
    <group
      ref={groupRef}
      position={[0, RAZOR_FINAL_POSE.positionY, 0]}
      scale={RAZOR_FINAL_POSE.scale}
    >
      <group ref={floatGroupRef}>
        <primitive object={cloned} />
      </group>
    </group>
  );
};
