'use client';

import { useGLTF } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnv } from '@/components/three/RoomEnv';
import { BARBER_POLE } from '@/lib/constants/models3d';

useGLTF.preload(BARBER_POLE.modelPath);

const BarberPoleMesh = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(BARBER_POLE.modelPath);
  const cloned = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    const box = new THREE.Box3().setFromObject(cloned);
    const center = new THREE.Vector3();
    box.getCenter(center);
    cloned.position.sub(center);
  }, [cloned]);

  useFrame((_, delta) => {
    const g = groupRef.current;
    if (!g) return;
    g.rotation.y += delta * BARBER_POLE.rotationSpeedRad;
  });

  return (
    <group ref={groupRef} scale={BARBER_POLE.scale}>
      <primitive object={cloned} />
    </group>
  );
};

export const BarberPoleScene = () => (
  <Canvas
    style={{ position: 'absolute', inset: 0 }}
    gl={{ antialias: true, powerPreference: 'high-performance' }}
    camera={{
      position: [...BARBER_POLE.cameraPos],
      fov: BARBER_POLE.cameraFov,
      near: 0.1,
      far: 100,
    }}
  >
    <RoomEnv intensity={0.9} />
    <ambientLight intensity={0.5} />
    <directionalLight position={[2, 3, 4]} intensity={1.6} color={0xfff2dc} />
    <directionalLight position={[-2, 2, 3]} intensity={0.6} color={0xc8a572} />
    <Suspense fallback={null}>
      <BarberPoleMesh />
    </Suspense>
  </Canvas>
);

export default BarberPoleScene;
