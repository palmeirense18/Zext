'use client';

import type { RefObject } from 'react';

interface FooterWordmarkProps {
  wordmarkRef: RefObject<HTMLHeadingElement | null>;
}

export const FooterWordmark = ({ wordmarkRef }: FooterWordmarkProps) => (
  <div
    className="flex items-center justify-center"
    style={{
      paddingTop: 'clamp(4rem, 8vw, 8rem)',
      paddingBottom: 'clamp(4rem, 8vw, 8rem)',
      paddingLeft: 'clamp(1.5rem, 5vw, 5rem)',
      paddingRight: 'clamp(1.5rem, 5vw, 5rem)',
    }}
  >
    <h2
      ref={wordmarkRef}
      className="m-0 font-display font-light"
      style={{
        fontSize: 'clamp(7rem, 18vw, 17.5rem)',
        lineHeight: 0.85,
        letterSpacing: '-0.04em',
        color: 'var(--color-contato-fg)',
        textAlign: 'center',
        willChange: 'transform, opacity',
      }}
    >
      ZEXT.
    </h2>
  </div>
);
