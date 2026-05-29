'use client';

import { useGSAP } from '@gsap/react';
import { type RefObject, useRef } from 'react';
import type * as THREE from 'three';
import { HERO_EASE, HERO_TIMING, RAZOR_FINAL_POSE } from '@/lib/constants/hero';
import { ensureGsapPlugins, gsap, SplitText } from '@/lib/gsap';

type MaterialWithOpacity = THREE.Material & { opacity: number; transparent: boolean };

interface HeroTimelineRefs {
  containerRef: RefObject<HTMLDivElement | null>;
  razorGroupRef: RefObject<THREE.Group | null>;
  razorMaterialsRef: RefObject<MaterialWithOpacity[]>;
  freeMotionRef: RefObject<boolean>;
  titleRef: RefObject<HTMLHeadingElement | null>;
  taglineRef: RefObject<HTMLParagraphElement | null>;
}

interface UseHeroTimelineOptions extends HeroTimelineRefs {
  ready: boolean;
  reducedMotion: boolean;
}

const setRazorFinalPose = (group: THREE.Group): void => {
  group.rotation.set(
    RAZOR_FINAL_POSE.rotationX,
    RAZOR_FINAL_POSE.rotationY,
    RAZOR_FINAL_POSE.rotationZ
  );
  group.position.set(RAZOR_FINAL_POSE.positionX, RAZOR_FINAL_POSE.positionY, 0);
  group.scale.setScalar(RAZOR_FINAL_POSE.scale);
};

export const useHeroTimeline = ({
  containerRef,
  razorGroupRef,
  razorMaterialsRef,
  freeMotionRef,
  titleRef,
  taglineRef,
  ready,
  reducedMotion,
}: UseHeroTimelineOptions): void => {
  const splitsRef = useRef<SplitText[]>([]);

  useGSAP(
    () => {
      ensureGsapPlugins();

      const razorGroup = razorGroupRef.current;
      const materials = razorMaterialsRef.current;
      const title = titleRef.current;
      const tagline = taglineRef.current;

      if (!razorGroup || !title || !tagline) return;

      for (const split of splitsRef.current) split.revert();
      splitsRef.current = [];

      if (!ready) {
        if (materials.length) gsap.set(materials, { opacity: 0 });
        gsap.set([title, tagline], { opacity: 0 });
        freeMotionRef.current = false;
        return;
      }

      if (reducedMotion) {
        // Materials are handled by Razor.tsx itself (self-contained fade-in
        // there). Here we just lock the pose and reveal text immediately.
        setRazorFinalPose(razorGroup);
        gsap.set([title, tagline], { opacity: 1, y: 0 });
        freeMotionRef.current = true;
        return;
      }

      const titleSplit = new SplitText(title, { type: 'chars', charsClass: 'split-char' });
      const taglineSplit = new SplitText(tagline, { type: 'words', wordsClass: 'split-word' });
      splitsRef.current.push(titleSplit, taglineSplit);

      // Material opacity is animated by Razor.tsx itself (not here) so the
      // fade-in survives StrictMode unmount/remount cycles where this
      // useGSAP scope's cleanup would otherwise revert it.
      gsap.set([title, tagline], { opacity: 1 });
      gsap.set(titleSplit.chars, { yPercent: 110, opacity: 0 });
      gsap.set(taglineSplit.words, { yPercent: 80, opacity: 0 });
      freeMotionRef.current = false;
      setRazorFinalPose(razorGroup);

      // paused: true + explicit play(0) — we build the timeline first then
      // start it. Avoids any edge case where the timeline's auto-play kicks
      // off before all tweens are appended (e.g. when the first tween's
      // position is > 0 the playhead would otherwise have nothing to
      // animate until that offset).
      const tl = gsap.timeline({ paused: true });

      tl.to(
        titleSplit.chars,
        {
          yPercent: 0,
          opacity: 1,
          duration: HERO_TIMING.titleDuration,
          stagger: HERO_TIMING.titleStagger,
          ease: HERO_EASE.textReveal,
        },
        HERO_TIMING.titleStart
      );

      tl.to(
        taglineSplit.words,
        {
          yPercent: 0,
          opacity: 1,
          duration: HERO_TIMING.taglineDuration,
          stagger: HERO_TIMING.taglineStagger,
          ease: HERO_EASE.textReveal,
        },
        HERO_TIMING.taglineStart
      );

      tl.call(
        () => {
          freeMotionRef.current = true;
        },
        undefined,
        HERO_TIMING.freeMotionStart
      );

      tl.play(0);

      return () => {
        tl.kill();
        for (const split of splitsRef.current) split.revert();
        splitsRef.current = [];
      };
    },
    {
      scope: containerRef,
      dependencies: [ready, reducedMotion],
    }
  );
};
