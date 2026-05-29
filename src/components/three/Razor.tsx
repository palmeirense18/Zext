'use client';

// NOTE: This component loads salon_clippers.glb as the global scissors model
// (despite "Razor" naming, kept for legacy refs and timeline contracts).
// razor.glb / SobreRazor were removed in Fix 3 — the page-global
// ScissorsScene covers all sections via the scroll-driven travel.

import { useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { type RefObject, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { ParallaxRef } from '@/hooks/useMouseParallax';
import { FLOAT, PARALLAX, RAZOR_BASE_ROTATION, RAZOR_FINAL_POSE } from '@/lib/constants/hero';
import { ensureGsapPlugins, gsap } from '@/lib/gsap';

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
  mat.transparent = true;
  mat.opacity = 0;
  // envMapIntensity calibrated for the directional-light rig + RoomEnv
  // PMREM at intensity 0.9. Metals dropped from 1.6 → 0.8 because the
  // bright PMREM ceiling was washing out the scissors to pure white in
  // off-center poses (Sobre/Servicos/Contato). Non-metals dropped from
  // 0.55 → 0.4 for matching tonal range.
  if (mat.metalness > 0.5) {
    mat.envMapIntensity = 0.8;
  } else {
    mat.envMapIntensity = 0.4;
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
  const invalidate = useThree((state) => state.invalidate);
  const gl = useThree((state) => state.gl);
  const visibleRef = useRef(true);

  const { scene } = useGLTF('/models/salon_clippers.glb');

  // SYNC clone preparation: zero internal Sketchfab offsets, tune materials
  // to opacity 0, auto-center — all before the first paint, so the model
  // never renders cru/teleporta.
  const { cloned, materials } = useMemo(() => {
    const cloned = scene.clone(true);
    const materials: StandardLikeMaterial[] = [];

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
      materials.push(tuneMaterial(obj.material as StandardLikeMaterial));
    });

    cloned.updateWorldMatrix(true, true);
    const box = new THREE.Box3().setFromObject(cloned);
    const center = new THREE.Vector3();
    box.getCenter(center);
    cloned.position.sub(center);

    return { cloned, materials };
  }, [scene]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: groupRef/floatGroupRef are read lazily inside dev-only getters on window.__scissors__, not at effect-run time — adding ref.current to the deps would be a mutable-ref anti-pattern.
  useEffect(() => {
    materialsRef.current = materials;
    onReadyRef.current();

    // DEV-ONLY instrumentation. Lets the orchestrator inspect/tune scissors
    // poses live via browser console without rebuilding. Example:
    //   window.__scissors__.group.rotation.set(0, 0, -Math.PI/2)
    //   window.__scissors__.group.rotation
    if (process.env.NODE_ENV !== 'production' && typeof window !== 'undefined') {
      (window as unknown as { __scissors__?: unknown }).__scissors__ = {
        get group() {
          return groupRef.current;
        },
        get floatGroup() {
          return floatGroupRef.current;
        },
        get materials() {
          return materialsRef.current;
        },
        invalidate,
      };
    }

    // Self-contained fade-in. Lives here (not in useHeroTimeline) so it
    // ALWAYS runs when Razor mounts — including the StrictMode double-
    // mount in dev, where the previous Hero-driven fade-in animation
    // would target now-stale materials and the scissors would stay at
    // opacity 0 forever. By owning the fade locally, the materials are
    // guaranteed to reach opacity 1 right after mount.
    ensureGsapPlugins();
    const fade = gsap.to(materials, {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out',
      delay: 0.15,
      overwrite: false,
      onUpdate: () => invalidate(),
    });

    return () => {
      fade.kill();
      // NOTE: previously this cleanup disposed geometry+material refs,
      // but THREE.Object3D.clone() SHARES those by reference with the
      // cached GLTF scene from useGLTF, so disposing them broke the
      // next mount (StrictMode/HMR) by leaving disposed GPU resources
      // attached to the new instance. Let GC + useGLTF.cache.clear()
      // handle teardown when the GLTF itself unloads.
    };
  }, [materials, materialsRef, invalidate]);

  useEffect(() => {
    const canvas = gl.domElement;
    if (!canvas || typeof window === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const wasVisible = visibleRef.current;
        visibleRef.current = entry.isIntersecting;
        if (!wasVisible && entry.isIntersecting) invalidate();
      },
      { rootMargin: '100px', threshold: 0 }
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [gl, invalidate]);

  useFrame((state) => {
    if (!visibleRef.current) return;
    const floatGroup = floatGroupRef.current;
    if (!floatGroup || !freeMotionRef.current) return;
    // Only when freeMotion is active (Hero + idle dwell) do we mutate the
    // float pose and request another frame. During scroll-driven travel
    // (freeMotion=false), the timeline's onUpdate invalidates explicitly,
    // so this loop stays quiet and the canvas idles instead of burning
    // GPU on every frame.
    const elapsed = state.clock.elapsedTime;
    floatGroup.position.y = Math.sin(elapsed * FLOAT.frequencyHz * Math.PI * 2) * FLOAT.amplitudeY;

    const target = parallaxRef.current;
    const targetRotY = target.x * PARALLAX.rotationYRange;
    const targetRotX = target.y * PARALLAX.rotationXRange;
    floatGroup.rotation.y += (targetRotY - floatGroup.rotation.y) * PARALLAX.lerp;
    floatGroup.rotation.x += (targetRotX - floatGroup.rotation.x) * PARALLAX.lerp;
    invalidate();
  });

  return (
    <group
      ref={groupRef}
      position={[RAZOR_FINAL_POSE.positionX, RAZOR_FINAL_POSE.positionY, 0]}
      rotation={[
        RAZOR_FINAL_POSE.rotationX,
        RAZOR_FINAL_POSE.rotationY,
        RAZOR_FINAL_POSE.rotationZ,
      ]}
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
