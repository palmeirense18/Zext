'use client';

import { useGSAP } from '@gsap/react';
import type { RefObject } from 'react';
import { gsap } from '@/lib/gsap';

interface UseHeaderEntryOptions {
  containerRef: RefObject<HTMLElement | null>;
  logoRef: RefObject<HTMLElement | null>;
  navItemsRef: RefObject<(HTMLElement | null)[]>;
  reducedMotion: boolean;
}

export const useHeaderEntry = ({
  containerRef,
  logoRef,
  navItemsRef,
  reducedMotion,
}: UseHeaderEntryOptions): void => {
  useGSAP(
    () => {
      const logo = logoRef.current;
      const items = (navItemsRef.current ?? []).filter((el): el is HTMLElement => el !== null);

      if (reducedMotion) {
        if (logo) gsap.set(logo, { opacity: 1, y: 0 });
        if (items.length) gsap.set(items, { opacity: 1, y: 0 });
        return;
      }

      // Defensive synchronous lock to opacity 0 before paint — prevents flash
      // now that the CSS opacity-0 class no longer hardcodes the hidden state.
      if (logo) gsap.set(logo, { opacity: 0, y: -8 });
      if (items.length) gsap.set(items, { opacity: 0, y: -6 });

      if (logo) {
        gsap.fromTo(
          logo,
          { opacity: 0, y: -8 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', delay: 0.2 }
        );
      }
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: -6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'expo.out',
            stagger: 0.06,
            delay: 0.5,
          }
        );
      }
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );
};
