'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense, useEffect, useState, useSyncExternalStore } from 'react';
import * as THREE from 'three';
import { DustParticles } from '@/components/three/Atmosphere/DustParticles';
import { DPRController } from '@/components/three/DPRController';
import { Effects } from '@/components/three/Effects';
import { DramaticLighting } from '@/components/three/Lighting/DramaticLighting';
import { Razor } from '@/components/three/Razor';
import { RoomEnv } from '@/components/three/RoomEnv';
import { useGPUTier } from '@/hooks/useGPUTier';
import { useIsFinePointer } from '@/hooks/useIsFinePointer';
import { useMouseParallax } from '@/hooks/useMouseParallax';
import { useOrientationParallax } from '@/hooks/useOrientationParallax';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useScissorsScrollTimeline } from '@/hooks/useScissorsScrollTimeline';
import { TONE_MAPPING_EXPOSURE } from '@/lib/constants/hero';
import type { GPUTier } from '@/lib/gpu';
import {
  scissorsFreeMotionRef,
  scissorsGroupRef,
  scissorsMaterialsRef,
  scissorsReady,
} from '@/lib/scissors/refs';

const PARTICLE_COUNTS: Record<GPUTier, number> = {
  low: 80,
  mid: 130,
  high: 180,
};

const useIsMobile = (): boolean => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    setIsMobile(mq.matches);
    const handler = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return isMobile;
};

/**
 * TimelineDriver — mounted INSIDE the Canvas so it can read the live camera
 * and pass it to the scroll-driven travel hook. Separated from the outer
 * Canvas component because useThree() is only valid inside R3F.
 */
const TimelineDriver = ({
  reducedMotion,
  isMobile,
  ready,
}: {
  reducedMotion: boolean;
  isMobile: boolean;
  ready: boolean;
}) => {
  useScissorsScrollTimeline({
    groupRef: scissorsGroupRef,
    freeMotionRef: scissorsFreeMotionRef,
    reducedMotion,
    isMobile,
    ready,
  });
  return null;
};

/**
 * ScissorsScene — page-global fixed canvas that owns the scissors and all
 * its supporting Three.js infrastructure (env map, dramatic lighting, dust).
 * The scissors itself is animated by two systems:
 *   1. useHeroTimeline (in Hero.tsx) — reveal: opacity + initial pose
 *   2. useScissorsScrollTimeline (mounted here as <TimelineDriver/>) —
 *      scroll-driven travel across the four downstream sections
 *
 * Both use the singleton refs in lib/scissors/refs.ts so they coordinate
 * without prop-drilling through page-level components.
 */
export const ScissorsScene = () => {
  const tier = useGPUTier();
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const isFinePointer = useIsFinePointer();
  const mouseParallax = useMouseParallax(!reducedMotion && isFinePointer);
  const orientationParallax = useOrientationParallax(!reducedMotion && !isFinePointer);
  const parallaxRef = isFinePointer ? mouseParallax : orientationParallax;

  const ready = useSyncExternalStore(scissorsReady.subscribe, scissorsReady.get, () => false);

  const cameraZ = isMobile ? 16 : 14;
  const particleCount = PARTICLE_COUNTS[tier];

  return (
    <div
      aria-hidden
      style={{
        position: 'fixed',
        inset: 0,
        // z-index: -1 — sits above body background but BELOW non-positioned
        // section content (per CSS painting spec: positioned descendants
        // with negative z paint before in-flow descendants). Section
        // colored backgrounds use z-index: -2 child layers so they live
        // even lower in the stack and the scissors travels visibly
        // between them and section text. The Header (z-50) stays above
        // everything. pointer-events:none ensures CTA buttons remain
        // clickable when the scissors visually lands behind them.
        zIndex: -1,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        style={{ position: 'absolute', inset: 0 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: TONE_MAPPING_EXPOSURE,
          alpha: true,
        }}
        camera={{ position: [0, 0.5, cameraZ], fov: 32, near: 0.1, far: 100 }}
        frameloop="demand"
      >
        <DPRController tier={tier} />
        <RoomEnv intensity={0.9} />
        <DramaticLighting tier={tier} />
        <Suspense fallback={null}>
          <Razor
            groupRef={scissorsGroupRef}
            materialsRef={scissorsMaterialsRef}
            freeMotionRef={scissorsFreeMotionRef}
            parallaxRef={parallaxRef}
            onReady={() => scissorsReady.set(true)}
          />
        </Suspense>
        <DustParticles count={particleCount} activeRef={scissorsFreeMotionRef} />
        <Effects tier={tier} />
        <TimelineDriver reducedMotion={reducedMotion} isMobile={isMobile} ready={ready} />
      </Canvas>
    </div>
  );
};

export default ScissorsScene;
