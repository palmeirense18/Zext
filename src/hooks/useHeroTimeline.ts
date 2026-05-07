'use client';

import { useGSAP } from '@gsap/react';
import { type RefObject, useRef } from 'react';
import type * as THREE from 'three';
import { sounds } from '@/lib/audio/sounds';
import { HERO_EASE, HERO_TIMING, RAZOR_FINAL_POSE } from '@/lib/constants/hero';
import { ensureGsapPlugins, gsap, SplitText } from '@/lib/gsap';
import { isSoundEnabled } from './useSound';

type MaterialWithOpacity = THREE.Material & { opacity: number; transparent: boolean };

interface HeroTimelineRefs {
  containerRef: RefObject<HTMLDivElement | null>;
  zGroupRef: RefObject<THREE.Group | null>;
  zMaterialRef: RefObject<MaterialWithOpacity | null>;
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
  group.position.set(0, RAZOR_FINAL_POSE.positionY, 0);
  group.scale.setScalar(RAZOR_FINAL_POSE.scale);
};

export const useHeroTimeline = ({
  containerRef,
  zGroupRef,
  zMaterialRef,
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

      const zGroup = zGroupRef.current;
      const zMaterial = zMaterialRef.current;
      const razorGroup = razorGroupRef.current;
      const materials = razorMaterialsRef.current;
      const title = titleRef.current;
      const tagline = taglineRef.current;

      if (!zGroup || !zMaterial || !razorGroup || !title || !tagline) return;

      for (const split of splitsRef.current) split.revert();
      splitsRef.current = [];

      if (!ready) {
        zGroup.visible = true;
        gsap.set(zGroup.scale, { x: 1, y: 1, z: 1 });
        gsap.set(zMaterial, { opacity: 1 });
        gsap.set([title, tagline], { opacity: 0 });
        freeMotionRef.current = false;
        return;
      }

      if (reducedMotion) {
        zGroup.visible = false;
        gsap.set(zMaterial, { opacity: 0 });
        for (const mat of materials) gsap.set(mat, { opacity: 1 });
        setRazorFinalPose(razorGroup);
        gsap.set([title, tagline], { opacity: 1, y: 0 });
        freeMotionRef.current = true;
        return;
      }

      const titleSplit = new SplitText(title, { type: 'chars', charsClass: 'split-char' });
      const taglineSplit = new SplitText(tagline, { type: 'words', wordsClass: 'split-word' });
      splitsRef.current.push(titleSplit, taglineSplit);

      zGroup.visible = true;
      gsap.set(materials, { opacity: 0 });
      gsap.set(zMaterial, { opacity: 1 });
      gsap.set(zGroup.scale, { x: 1, y: 1, z: 1 });
      gsap.set([title, tagline], { opacity: 1 });
      gsap.set(titleSplit.chars, { yPercent: 110, opacity: 0 });
      gsap.set(taglineSplit.words, { yPercent: 80, opacity: 0 });
      freeMotionRef.current = false;
      razorGroup.scale.setScalar(RAZOR_FINAL_POSE.scale);
      razorGroup.position.set(0, RAZOR_FINAL_POSE.positionY, 0);
      razorGroup.rotation.set(
        RAZOR_FINAL_POSE.rotationX,
        RAZOR_FINAL_POSE.rotationY,
        RAZOR_FINAL_POSE.rotationZ
      );

      const tl = gsap.timeline();

      tl.to(
        zGroup.rotation,
        { y: '+=3.14', duration: HERO_TIMING.phase0Duration, ease: 'none' },
        0
      );

      tl.to(
        zGroup.scale,
        {
          x: 1.6,
          y: 0.55,
          duration: HERO_TIMING.morphDuration,
          ease: HERO_EASE.morph,
        },
        HERO_TIMING.morphStart - 0.3
      );

      tl.call(
        () => {
          if (isSoundEnabled()) sounds.morphSwoosh();
        },
        undefined,
        HERO_TIMING.morphStart
      );

      tl.to(
        zMaterial,
        { opacity: 0, duration: HERO_TIMING.fadeOutZ, ease: 'power2.in' },
        HERO_TIMING.morphStart
      );

      // Hide Z entirely once it's fully faded — eliminates any residual
      // depth/shadow occlusion against the razor and overlay.
      tl.set(zGroup, { visible: false }, HERO_TIMING.morphStart + HERO_TIMING.fadeOutZ);

      tl.to(
        materials,
        { opacity: 1, duration: HERO_TIMING.fadeInRazor, ease: 'power2.out' },
        HERO_TIMING.morphStart
      );

      tl.fromTo(
        razorGroup.scale,
        {
          x: RAZOR_FINAL_POSE.scale * 0.85,
          y: RAZOR_FINAL_POSE.scale * 0.85,
          z: RAZOR_FINAL_POSE.scale * 0.85,
        },
        {
          x: RAZOR_FINAL_POSE.scale,
          y: RAZOR_FINAL_POSE.scale,
          z: RAZOR_FINAL_POSE.scale,
          duration: 1.4,
          ease: HERO_EASE.poseSettle,
        },
        HERO_TIMING.morphStart
      );

      tl.fromTo(
        razorGroup.rotation,
        { x: 0, y: 0 },
        {
          x: RAZOR_FINAL_POSE.rotationX,
          y: RAZOR_FINAL_POSE.rotationY,
          duration: 1.6,
          ease: HERO_EASE.poseSettle,
        },
        HERO_TIMING.morphStart + 0.2
      );

      tl.to(
        titleSplit.chars,
        {
          yPercent: 0,
          opacity: 0.85,
          duration: 0.9,
          ease: HERO_EASE.textReveal,
          stagger: 0.06,
        },
        HERO_TIMING.textStart
      );

      tl.to(
        taglineSplit.words,
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          ease: HERO_EASE.textReveal,
          stagger: 0.05,
        },
        HERO_TIMING.textStart + 0.4
      );

      tl.call(
        () => {
          freeMotionRef.current = true;
        },
        undefined,
        HERO_TIMING.freeStart
      );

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
