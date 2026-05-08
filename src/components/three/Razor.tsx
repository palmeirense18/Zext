'use client';

// NOTE: This component currently loads salon_clippers.glb as the Hero focal
// model (despite "Razor" naming, kept for legacy refs and timeline contracts).
// Sobre's reappearing object lives separately in SobreRazor.tsx and continues
// to load razor.glb.

import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { type RefObject, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { ParallaxRef } from '@/hooks/useMouseParallax';
import { FLOAT, PARALLAX, RAZOR_BASE_ROTATION, RAZOR_FINAL_POSE } from '@/lib/constants/hero';

useGLTF.preload('/models/salon_clippers.glb');

type StandardLikeMaterial = THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;

const isStandardLike = (mat: THREE.Material | THREE.Material[]): mat is StandardLikeMaterial => {
  const single = Array.isArray(mat) ? mat[0] : mat;
  return single instanceof THREE.MeshStandardMaterial;
};

/**
 * Mesh names in this specific .glb are inverted (handle/blade swapped) and
 * we can't rely on heuristics. So we keep the modeler's original materials
 * (color, metalness, roughness, maps) and only adjust:
 *  - transparent + opacity (so the GSAP fade-in animation works)
 *  - envMapIntensity (calibrated for our dramatic scene)
 *  - clearcoat (subtle polish on non-metallic parts)
 */
const tuneMaterial = (mat: StandardLikeMaterial): StandardLikeMaterial => {
  // TEMP: morph timeline currently broken (ready never fires due to Suspense
  // timing issue between useGLTF and useEffect). Setting opacity 1 so model is
  // visible immediately without needing the morph. Fix in dedicated prompt.
  mat.transparent = true;
  mat.opacity = 1;
  if (mat.metalness > 0.5) {
    mat.envMapIntensity = 1.6;
  } else {
    mat.envMapIntensity = 0.55;
    if (mat instanceof THREE.MeshPhysicalMaterial) {
      mat.clearcoat = 0.3;
      mat.clearcoatRoughness = 0.35;
    }
  }
  mat.needsUpdate = true;
  return mat;
};

interface RazorProps {
  groupRef: RefObject<THREE.Group | null>;
  materialsRef: RefObject<StandardLikeMaterial[]>;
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

  const { scene } = useGLTF('/models/salon_clippers.glb');
  const cloned = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    materialsRef.current = [];

    // Some .glb files (notably Sketchfab exports) carry massive internal
    // position offsets in inner groups. Zero them out before computing bounds.
    cloned.traverse((obj) => {
      if (obj === cloned) return;
      if (
        obj instanceof THREE.Group &&
        (Math.abs(obj.position.x) > 100 ||
          Math.abs(obj.position.y) > 100 ||
          Math.abs(obj.position.z) > 100)
      ) {
        obj.position.set(0, 0, 0);
      }
    });

    cloned.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      obj.castShadow = false;
      obj.receiveShadow = false;
      if (!obj.material || !isStandardLike(obj.material)) return;
      const tuned = tuneMaterial(obj.material as StandardLikeMaterial);
      materialsRef.current.push(tuned);
    });

    // Auto-center: compute box in world space, convert center to cloned's
    // parent's local frame before subtracting (handles parent scale chains).
    cloned.updateWorldMatrix(true, true);
    const box = new THREE.Box3().setFromObject(cloned);
    const center = new THREE.Vector3();
    box.getCenter(center);
    if (cloned.parent) {
      cloned.parent.worldToLocal(center);
    }
    cloned.position.sub(center);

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
        <group rotation={[RAZOR_BASE_ROTATION.x, RAZOR_BASE_ROTATION.y, RAZOR_BASE_ROTATION.z]}>
          <primitive object={cloned} />
        </group>
      </group>
    </group>
  );
};
