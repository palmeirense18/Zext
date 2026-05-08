'use client';

import { useGLTF } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnv } from '@/components/three/RoomEnv';
import { SALON_CLIPPERS } from '@/lib/constants/models3d';

useGLTF.preload(SALON_CLIPPERS.modelPath);

type StandardLikeMaterial = THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;

const isStandardLike = (mat: THREE.Material): mat is StandardLikeMaterial =>
  mat instanceof THREE.MeshStandardMaterial;

const ClippersMesh = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(SALON_CLIPPERS.modelPath);
  const cloned = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    cloned.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      obj.castShadow = false;
      obj.receiveShadow = false;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of mats) {
        if (!mat || !isStandardLike(mat)) continue;
        // Clone material to isolate Servicos tuning from any other consumer
        const cloneMat = mat.clone();
        cloneMat.envMapIntensity = cloneMat.metalness > 0.5 ? 1.4 : 0.6;
        cloneMat.needsUpdate = true;
        if (Array.isArray(obj.material)) {
          const idx = obj.material.indexOf(mat);
          if (idx >= 0) obj.material[idx] = cloneMat;
        } else {
          obj.material = cloneMat;
        }
      }
    });
    const box = new THREE.Box3().setFromObject(cloned);
    const center = new THREE.Vector3();
    box.getCenter(center);
    cloned.position.sub(center);
  }, [cloned]);

  useFrame((state) => {
    const g = groupRef.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    g.position.y =
      Math.sin(t * SALON_CLIPPERS.floatFreq * Math.PI * 2) * SALON_CLIPPERS.floatAmplitude;
    g.rotation.x =
      SALON_CLIPPERS.finalRotX +
      Math.sin(t * SALON_CLIPPERS.wobbleFreq * Math.PI * 2) * SALON_CLIPPERS.wobbleAmplitudeRad;
    g.rotation.y =
      SALON_CLIPPERS.finalRotY +
      Math.sin(t * SALON_CLIPPERS.wobbleFreq * Math.PI * 2 * 0.7) *
        SALON_CLIPPERS.wobbleAmplitudeRad;
    g.rotation.z =
      Math.sin(t * SALON_CLIPPERS.wobbleFreq * Math.PI * 2 * 0.5) *
      (SALON_CLIPPERS.wobbleAmplitudeRad * 0.6);
  });

  return (
    <group ref={groupRef} scale={SALON_CLIPPERS.scale}>
      <group
        rotation={[
          SALON_CLIPPERS.baseRotation.x,
          SALON_CLIPPERS.baseRotation.y,
          SALON_CLIPPERS.baseRotation.z,
        ]}
      >
        <primitive object={cloned} />
      </group>
    </group>
  );
};

export const SalonClippersScene = () => (
  <Canvas
    style={{ position: 'absolute', inset: 0 }}
    gl={{ antialias: true, powerPreference: 'high-performance' }}
    camera={{
      position: [...SALON_CLIPPERS.cameraPos],
      fov: SALON_CLIPPERS.cameraFov,
      near: 0.1,
      far: 100,
    }}
  >
    <RoomEnv intensity={0.7} />
    <ambientLight intensity={0.3} />
    <directionalLight position={[3, 4, 5]} intensity={1.4} color={0xfff0d8} />
    <directionalLight position={[-3, 2, 4]} intensity={0.5} color={0xa0b8d0} />
    <Suspense fallback={null}>
      <ClippersMesh />
    </Suspense>
  </Canvas>
);

export default SalonClippersScene;
