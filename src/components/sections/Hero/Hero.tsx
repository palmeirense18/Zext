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
  const zGroupRef = useRef<THREE.Group>(null);
  const zMaterialRef = useRef<THREE.MeshPhysicalMaterial>(null);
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
    zGroupRef,
    zMaterialRef,
    razorGroupRef,
    razorMaterialsRef,
    freeMotionRef,
    titleRef,
    taglineRef,
    ready: razorReady,
    reducedMotion,
  });

  useHeroScrollTransition({ containerRef, contentRef, reducedMotion });

  return (
    <section
      ref={containerRef}
      data-section-theme="dark"
      className="tech-grid tech-mesh-hero relative h-[100svh] w-full overflow-hidden bg-bg"
      aria-label="Zext — Barbearia Americana"
    >
      <div ref={contentRef} className="absolute inset-0">
        <HeroCanvas
          tier={tier}
          isMobile={isMobile}
          zGroupRef={zGroupRef}
          zMaterialRef={zMaterialRef}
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
