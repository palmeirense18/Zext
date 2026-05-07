'use client';

import { Canvas } from '@react-three/fiber';
import { type RefObject, Suspense } from 'react';
import * as THREE from 'three';
import { DustParticles } from '@/components/three/Atmosphere/DustParticles';
import { VolumetricCone } from '@/components/three/Atmosphere/VolumetricCone';
import { DPRController } from '@/components/three/DPRController';
import { Effects } from '@/components/three/Effects';
import { DramaticLighting } from '@/components/three/Lighting/DramaticLighting';
import { Razor } from '@/components/three/Razor';
import { RoomEnv } from '@/components/three/RoomEnv';
import { ZMark } from '@/components/three/ZMark';
import type { ParallaxRef } from '@/hooks/useMouseParallax';
import { TONE_MAPPING_EXPOSURE } from '@/lib/constants/hero';
import type { GPUTier } from '@/lib/gpu';

interface HeroCanvasProps {
  tier: GPUTier;
  isMobile: boolean;
  zGroupRef: RefObject<THREE.Group | null>;
  zMaterialRef: RefObject<THREE.MeshPhysicalMaterial | null>;
  razorGroupRef: RefObject<THREE.Group | null>;
  razorMaterialsRef: RefObject<(THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial)[]>;
  freeMotionRef: RefObject<boolean>;
  parallaxRef: ParallaxRef;
  onRazorReady: () => void;
}

const PARTICLE_COUNTS: Record<GPUTier, number> = {
  low: 120,
  mid: 250,
  high: 350,
};

export const HeroCanvas = ({
  tier,
  isMobile,
  zGroupRef,
  zMaterialRef,
  razorGroupRef,
  razorMaterialsRef,
  freeMotionRef,
  parallaxRef,
  onRazorReady,
}: HeroCanvasProps) => {
  const cameraZ = isMobile ? 16 : 14;
  const showVolumetric = tier !== 'low';
  const particleCount = PARTICLE_COUNTS[tier];

  return (
    <Canvas
      style={{ position: 'absolute', inset: 0 }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: TONE_MAPPING_EXPOSURE,
      }}
      camera={{ position: [0, 0.5, cameraZ], fov: 32, near: 0.1, far: 100 }}
    >
      <DPRController tier={tier} />
      <color attach="background" args={[0x0a0a0a]} />
      <RoomEnv intensity={0.9} />
      <DramaticLighting tier={tier} />
      <ZMark groupRef={zGroupRef} materialRef={zMaterialRef} />
      <Suspense fallback={null}>
        <Razor
          groupRef={razorGroupRef}
          materialsRef={razorMaterialsRef}
          freeMotionRef={freeMotionRef}
          parallaxRef={parallaxRef}
          onReady={onRazorReady}
        />
      </Suspense>
      {showVolumetric && <VolumetricCone />}
      <DustParticles count={particleCount} />
      <Effects tier={tier} />
    </Canvas>
  );
};

export default HeroCanvas;
