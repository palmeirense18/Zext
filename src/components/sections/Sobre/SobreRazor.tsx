'use client';

import { useGLTF } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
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

const RazorMesh = ({ scale }: { scale: number }) => {
  const groupRef = useRef<THREE.Group>(null);
  const invalidate = useThree((state) => state.invalidate);
  const gl = useThree((state) => state.gl);
  const { scene } = useGLTF('/models/razor.glb');
  const cloned = useMemo(() => scene.clone(true), [scene]);
  const visibleRef = useRef(true);

  useEffect(() => {
    performance.mark('sobre-razor-mount');
  }, []);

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

    return () => {
      cloned.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        obj.geometry?.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m?.dispose?.();
      });
    };
  }, [cloned]);

  useFrame((state) => {
    if (!visibleRef.current) return;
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
    invalidate();
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={scale}>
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

export const SobreRazor = () => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const scale = isMobile ? SOBRE_RAZOR.mobileScale : SOBRE_RAZOR.scale;
  const cameraPos = isMobile ? SOBRE_RAZOR.mobileCameraPos : SOBRE_RAZOR.cameraPos;

  return (
    <Canvas
      key={isMobile ? 'm' : 'd'}
      style={{ position: 'absolute', inset: 0 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      camera={{ position: [...cameraPos], fov: 32, near: 0.1, far: 100 }}
      frameloop="demand"
    >
      <color attach="background" args={['#ece7dd']} />
      <RoomEnv intensity={1.4} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={1.8} color={0xfffaf0} />
      <directionalLight position={[-3, 2, 4]} intensity={0.8} color={0xc8d8e8} />
      <Suspense fallback={null}>
        <RazorMesh scale={scale} />
      </Suspense>
    </Canvas>
  );
};

export default SobreRazor;
