'use client';

import type { RefObject } from 'react';

interface HeroOverlayProps {
  titleRef: RefObject<HTMLHeadingElement | null>;
  taglineRef: RefObject<HTMLParagraphElement | null>;
}

export const HeroOverlay = ({ titleRef, taglineRef }: HeroOverlayProps) => (
  <div className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center">
    <h1
      ref={titleRef}
      className="font-display font-light leading-[0.85] tracking-[-0.05em] text-fg [text-shadow:0_0_60px_rgba(10,10,10,0.6)]"
      style={{ fontSize: 'clamp(6rem, 18vw, 13rem)', opacity: 0 }}
    >
      ZEXT
    </h1>
    <p
      ref={taglineRef}
      className="mt-10 font-sans text-[0.7rem] font-normal uppercase text-muted tracking-widest-plus md:text-xs"
      style={{ opacity: 0 }}
    >
      Barbearia · Americana · SP
    </p>
  </div>
);
