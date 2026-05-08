'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type * as THREE from 'three';
import { useGPUTier } from '@/hooks/useGPUTier';
import { useHeroScrollTransition } from '@/hooks/useHeroScrollTransition';
import { useHeroTimeline } from '@/hooks/useHeroTimeline';
import { useIsFinePointer } from '@/hooks/useIsFinePointer';
import { useMouseParallax } from '@/hooks/useMouseParallax';
import { useOrientationParallax } from '@/hooks/useOrientationParallax';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { HeroOverlay } from './HeroOverlay';

const HeroCanvas = dynamic(() => import('./HeroCanvas'), {
  ssr: false,
  loading: () => null,
});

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

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const razorGroupRef = useRef<THREE.Group>(null);
  const razorMaterialsRef = useRef<(THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial)[]>([]);
  const freeMotionRef = useRef(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  const tier = useGPUTier();
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const isFinePointer = useIsFinePointer();
  const mouseParallax = useMouseParallax(!reducedMotion && isFinePointer);
  const orientationParallax = useOrientationParallax(!reducedMotion && !isFinePointer);
  const parallaxRef = isFinePointer ? mouseParallax : orientationParallax;

  const [razorReady, setRazorReady] = useState(false);

  useHeroTimeline({
    containerRef,
    razorGroupRef,
    razorMaterialsRef,
    freeMotionRef,
    titleRef,
    taglineRef,
    ready: razorReady,
    reducedMotion,
  });

  useHeroScrollTransition({ containerRef, contentRef, reducedMotion });

  // Prefetch the SobreRazor bundle during Hero idle so the Canvas + GLB
  // decode happens off the critical path. razor.glb is already preloaded
  // via Razor.tsx; this just lifts the JS module + scene processing.
  useEffect(() => {
    const prefetch = () => {
      void import('@/components/sections/Sobre/SobreRazor');
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(prefetch, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(prefetch, 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      ref={containerRef}
      data-section-theme="dark"
      data-no-contain
      className="tech-grid tech-mesh-hero relative h-[100svh] w-full overflow-hidden bg-bg"
      aria-label="Zext — Barbearia Americana"
    >
      <div ref={contentRef} className="absolute inset-0">
        <HeroCanvas
          tier={tier}
          isMobile={isMobile}
          razorGroupRef={razorGroupRef}
          razorMaterialsRef={razorMaterialsRef}
          freeMotionRef={freeMotionRef}
          parallaxRef={parallaxRef}
          onRazorReady={() => setRazorReady(true)}
        />
        <HeroOverlay titleRef={titleRef} taglineRef={taglineRef} />
      </div>
    </section>
  );
};
