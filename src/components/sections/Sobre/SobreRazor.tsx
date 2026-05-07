'use client';

import { useGLTF } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnv } from '@/components/three/RoomEnv';
import { SOBRE_RAZOR } from '@/lib/constants/sobre';

useGLTF.preload('/models/razor.glb');

type StandardLikeMaterial = THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;

const isStandardLike = (mat: THREE.Material): mat is StandardLikeMaterial =>
  mat instanceof THREE.MeshStandardMaterial;

const isolateAndTune = (mesh: THREE.Mesh): void => {
  // Deep-clone material so Sobre's tuning doesn't bleed into Hero's shared
  // material refs (Object3D.clone(true) shares materials by default).
  const source = mesh.material;
  const clone = (m: THREE.Material): THREE.Material => {
    const c = m.clone();
    if (isStandardLike(c)) {
      c.transparent = false;
      c.opacity = 1;
      c.envMapIntensity = c.metalness > 0.5 ? 0.85 : 0.8;
      c.needsUpdate = true;
    }
    return c;
  };
  mesh.material = Array.isArray(source) ? source.map(clone) : clone(source);
};

const RazorMesh = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/models/razor.glb');
  const cloned = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    cloned.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      obj.castShadow = false;
      obj.receiveShadow = false;
      isolateAndTune(obj);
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
      SOBRE_RAZOR.positionY +
      Math.sin(t * SOBRE_RAZOR.floatFreq * Math.PI * 2) * SOBRE_RAZOR.floatAmplitude;
    g.rotation.x =
      SOBRE_RAZOR.finalRotX +
      Math.sin(t * SOBRE_RAZOR.wobbleFreq * Math.PI * 2) * SOBRE_RAZOR.wobbleAmplitudeRad;
    g.rotation.y =
      SOBRE_RAZOR.finalRotY +
      Math.sin(t * SOBRE_RAZOR.wobbleFreq * Math.PI * 2 * 0.7) * SOBRE_RAZOR.wobbleAmplitudeRad;
    g.rotation.z =
      Math.sin(t * SOBRE_RAZOR.wobbleFreq * Math.PI * 2 * 0.5) *
      (SOBRE_RAZOR.wobbleAmplitudeRad * 0.6);
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={SOBRE_RAZOR.scale}>
      <group
        rotation={[
          SOBRE_RAZOR.baseRotation.x,
          SOBRE_RAZOR.baseRotation.y,
          SOBRE_RAZOR.baseRotation.z,
        ]}
      >
        <primitive object={cloned} />
      </group>
    </group>
  );
};

export const SobreRazor = () => (
  <Canvas
    style={{ position: 'absolute', inset: 0 }}
    gl={{ antialias: true, powerPreference: 'high-performance' }}
    camera={{ position: [0, 0, 14], fov: 32, near: 0.1, far: 100 }}
  >
    <color attach="background" args={['#ece7dd']} />
    <RoomEnv intensity={1.4} />
    <ambientLight intensity={0.4} />
    <directionalLight position={[3, 4, 5]} intensity={1.8} color={0xfffaf0} />
    <directionalLight position={[-3, 2, 4]} intensity={0.8} color={0xc8d8e8} />
    <Suspense fallback={null}>
      <RazorMesh />
    </Suspense>
  </Canvas>
);

export default SobreRazor;
