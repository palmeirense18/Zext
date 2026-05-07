'use client';

import { useGSAP } from '@gsap/react';
import { type RefObject, useRef } from 'react';
import { SOBRE_EASE, SOBRE_TIMING } from '@/lib/constants/sobre';
import { ensureGsapPlugins, gsap, SplitText } from '@/lib/gsap';
import { useReducedMotion } from './useReducedMotion';

interface UseSobreRevealOptions {
  containerRef: RefObject<HTMLElement | null>;
  eyebrowRef: RefObject<HTMLDivElement | null>;
  manifestoLinesRef: RefObject<(HTMLElement | null)[]>;
  blockEyebrowRef: RefObject<HTMLDivElement | null>;
  blockTitleRef: RefObject<HTMLHeadingElement | null>;
  blockBodyRef: RefObject<HTMLParagraphElement | null>;
  linkTrackRef: RefObject<HTMLSpanElement | null>;
}

export const useSobreReveal = (opts: UseSobreRevealOptions): void => {
  const reducedMotion = useReducedMotion();
  const splitsRef = useRef<SplitText[]>([]);

  useGSAP(
    () => {
      ensureGsapPlugins();

      const container = opts.containerRef.current;
      const eyebrow = opts.eyebrowRef.current;
      const lines = (opts.manifestoLinesRef.current ?? []).filter(
        (el): el is HTMLElement => el !== null
      );
      const blockEyebrow = opts.blockEyebrowRef.current;
      const blockTitle = opts.blockTitleRef.current;
      const blockBody = opts.blockBodyRef.current;
      const linkTrack = opts.linkTrackRef.current;

      if (
        !container ||
        !eyebrow ||
        lines.length === 0 ||
        !blockEyebrow ||
        !blockTitle ||
        !blockBody ||
        !linkTrack
      ) {
        return;
      }

      for (const s of splitsRef.current) s.revert();
      splitsRef.current = [];

      if (reducedMotion) {
        gsap.set([eyebrow, blockEyebrow, blockTitle, blockBody, ...lines], {
          opacity: 1,
          y: 0,
          rotateX: 0,
        });
        gsap.set(linkTrack, { scaleX: 1 });
        return;
      }

      const lineSplits = lines.map(
        (l) => new SplitText(l, { type: 'lines', linesClass: 'split-line' })
      );
      splitsRef.current.push(...lineSplits);
      const allManifestoLines = lineSplits.flatMap((s) => s.lines);

      const titleSplit = new SplitText(blockTitle, { type: 'chars', charsClass: 'split-char' });
      const bodySplit = new SplitText(blockBody, { type: 'words', wordsClass: 'split-word' });
      splitsRef.current.push(titleSplit, bodySplit);

      gsap.set([eyebrow, blockEyebrow], { opacity: 0, y: 12 });
      gsap.set(allManifestoLines, {
        yPercent: 110,
        rotateX: 75,
        opacity: 0,
        transformOrigin: '50% 0%',
      });
      gsap.set(titleSplit.chars, { yPercent: 110, opacity: 0 });
      gsap.set(bodySplit.words, { yPercent: 80, opacity: 0 });
      gsap.set(linkTrack, { scaleX: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: SOBRE_TIMING.triggerStart,
          end: SOBRE_TIMING.triggerEnd,
          toggleActions: 'play none none reverse',
        },
      });

      tl.to(
        eyebrow,
        { opacity: 1, y: 0, duration: SOBRE_TIMING.eyebrowDuration, ease: SOBRE_EASE.reveal },
        0
      );

      tl.to(
        allManifestoLines,
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: SOBRE_TIMING.manifestoLineDuration,
          stagger: SOBRE_TIMING.manifestoStagger,
          ease: SOBRE_EASE.reveal,
        },
        0.2
      );

      const blockStart = 0.2 + lines.length * SOBRE_TIMING.manifestoStagger + 0.4;

      tl.to(
        blockEyebrow,
        { opacity: 1, y: 0, duration: SOBRE_TIMING.eyebrowDuration, ease: SOBRE_EASE.reveal },
        blockStart
      );
      tl.to(
        titleSplit.chars,
        {
          yPercent: 0,
          opacity: 1,
          duration: SOBRE_TIMING.bodyDuration,
          stagger: 0.02,
          ease: SOBRE_EASE.reveal,
        },
        blockStart + 0.1
      );
      tl.to(
        bodySplit.words,
        {
          yPercent: 0,
          opacity: 1,
          duration: SOBRE_TIMING.bodyDuration,
          stagger: SOBRE_TIMING.bodyWordStagger,
          ease: SOBRE_EASE.reveal,
        },
        blockStart + 0.1 + SOBRE_TIMING.bodyDelay
      );
      tl.to(
        linkTrack,
        {
          scaleX: 1,
          duration: SOBRE_TIMING.underlineDuration,
          ease: SOBRE_EASE.underline,
        },
        blockStart + 0.8
      );

      return () => {
        tl.kill();
        for (const s of splitsRef.current) s.revert();
        splitsRef.current = [];
      };
    },
    { scope: opts.containerRef, dependencies: [reducedMotion] }
  );
};
