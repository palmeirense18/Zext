'use client';

import type { RefObject } from 'react';
import { SOBRE_INTRO_TEXT } from '@/lib/constants/sobre';

interface SobreIntroProps {
  eyebrowRef: RefObject<HTMLDivElement | null>;
  titleRef: RefObject<HTMLHeadingElement | null>;
  bodyRef: RefObject<HTMLParagraphElement | null>;
}

export const SobreIntro = ({ eyebrowRef, titleRef, bodyRef }: SobreIntroProps) => (
  <div
    className="mx-auto w-full"
    style={{
      maxWidth: '1280px',
      paddingLeft: 'clamp(1.5rem, 5vw, 5rem)',
      paddingRight: 'clamp(1.5rem, 5vw, 5rem)',
    }}
  >
    <div
      ref={eyebrowRef}
      className="mb-12 flex items-center gap-3 font-sans font-normal md:mb-20"
      style={{
        fontSize: '11px',
        letterSpacing: '0.28em',
        textTransform: 'uppercase',
        color: 'var(--color-sobre-muted)',
      }}
    >
      <span>{SOBRE_INTRO_TEXT.eyebrow.label}</span>
      <span aria-hidden>●</span>
      <span className="font-mono">{SOBRE_INTRO_TEXT.eyebrow.counter}</span>
    </div>

    <h2
      ref={titleRef}
      className="mb-10 font-display font-light"
      style={{
        fontSize: 'clamp(2.5rem, 7vw, 6rem)',
        lineHeight: 1.05,
        letterSpacing: '-0.02em',
        color: 'var(--color-sobre-fg)',
        maxWidth: '18ch',
        textWrap: 'pretty',
      }}
    >
      {SOBRE_INTRO_TEXT.title}
    </h2>

    <p
      ref={bodyRef}
      className="font-sans font-normal"
      style={{
        fontSize: 'clamp(0.95rem, 1.1vw, 1.0625rem)',
        lineHeight: 1.55,
        letterSpacing: '-0.005em',
        maxWidth: '42ch',
        color: 'var(--color-sobre-fg)',
      }}
    >
      {SOBRE_INTRO_TEXT.body}
    </p>
  </div>
);
