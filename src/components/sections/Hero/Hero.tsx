'use client';

import { useRef, useSyncExternalStore } from 'react';
import { useHeroScrollTransition } from '@/hooks/useHeroScrollTransition';
import { useHeroTimeline } from '@/hooks/useHeroTimeline';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import {
  scissorsFreeMotionRef,
  scissorsGroupRef,
  scissorsMaterialsRef,
  scissorsReady,
} from '@/lib/scissors/refs';
import { HeroOverlay } from './HeroOverlay';

const subscribeReady = scissorsReady.subscribe;
const getReady = scissorsReady.get;
const getReadyServer = (): boolean => false;

/**
 * Hero — overlay-only after the scissors-travel refactor. The scissors lives
 * in the page-global <ScissorsScene/> (mounted by app/layout.tsx). This
 * section keeps:
 *   - the pin + content fade scroll transition (useHeroScrollTransition)
 *   - the reveal animation that fades-in the scissors materials and the
 *     title/tagline (useHeroTimeline) — wired to the shared singleton refs
 *     so it animates the same group the travel timeline does.
 *
 * Parallax (mouse / device orientation) now lives inside ScissorsScene
 * because the canvas is global; the freeMotion gate still belongs to Hero
 * since the reveal is what "unlocks" the floating motion.
 */
export const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  const reducedMotion = useReducedMotion();
  const ready = useSyncExternalStore(subscribeReady, getReady, getReadyServer);

  useHeroTimeline({
    containerRef: contentRef,
    razorGroupRef: scissorsGroupRef,
    razorMaterialsRef: scissorsMaterialsRef,
    freeMotionRef: scissorsFreeMotionRef,
    titleRef,
    taglineRef,
    ready,
    reducedMotion,
  });

  useHeroScrollTransition({ containerRef, contentRef, reducedMotion });

  return (
    <section
      ref={containerRef}
      data-section-theme="dark"
      data-no-contain
      className="tech-grid tech-mesh-hero relative h-[100svh] w-full overflow-hidden"
      aria-label="Zext — Barbearia Americana"
    >
      {/* Bg div removed: when this section is pinned (position:fixed via
          ScrollTrigger), it creates a stacking context that traps the
          z-index:-2 bg div ABOVE the page-global canvas (z=-1), painting
          opaque black over the scissors. The body::before in globals.css
          already provides the global black background — sufficient here. */}
      <div ref={contentRef} className="absolute inset-0">
        <HeroOverlay titleRef={titleRef} taglineRef={taglineRef} />
      </div>
    </section>
  );
};
