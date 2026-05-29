'use client';

import type { CSSProperties, RefObject } from 'react';
import { MEGA_TITLE_LINES, type MegaTitleAlign } from '@/lib/constants/contato';

interface ContatoMegaTitleProps {
  linesRef: RefObject<(HTMLElement | null)[]>;
}

const alignStyle = (align: MegaTitleAlign): CSSProperties => {
  switch (align) {
    case 'left':
      return { textAlign: 'left' };
    case 'indent':
      // Responsive indent: 0% on tiny mobile, scales up to 30% desktop
      return { textAlign: 'left', paddingLeft: 'clamp(0%, 8vw, 30%)' };
    case 'right':
      return { textAlign: 'right' };
  }
};

export const ContatoMegaTitle = ({ linesRef }: ContatoMegaTitleProps) => (
  <h2
    aria-label={MEGA_TITLE_LINES.map((l) => l.text).join(' ')}
    className="relative m-0 flex flex-col"
    style={{ gap: 'clamp(0.25rem, 0.5vw, 0.5rem)' }}
  >
    {MEGA_TITLE_LINES.map((line, idx) => (
      <span
        key={line.text}
        ref={(el) => {
          linesRef.current[idx] = el;
        }}
        aria-hidden={idx > 0}
        className="block font-display font-light"
        style={{
          ...alignStyle(line.align),
          fontSize: 'clamp(4rem, 13vw, 12.5rem)',
          lineHeight: 0.95,
          letterSpacing: '-0.02em',
          color: 'var(--color-contato-fg)',
          backgroundImage:
            'linear-gradient(to top, var(--color-contato-line) 1px, transparent 1px)',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100% 100%',
          backgroundPosition: 'left bottom',
          paddingBottom: '0.05em',
          willChange: 'transform, opacity',
        }}
      >
        {line.text}
      </span>
    ))}
    {/*
      CTA anchor — direct child of h2, positioned in the underline gap
      BETWEEN Marca. (line 2) and Corta. (line 3), horizontally centered.
      This matches the user's reference image: scissors lies horizontal
      along the divider line with blades crossing into "Corta.".
      top: 66.66% → exactly at the 2/3 mark of the 3-line h2 = the
      visual gap between Marca. and Corta. underlines.
    */}
    <span
      aria-hidden
      data-scissors-anchor="cta"
      className="pointer-events-none absolute"
      style={{
        left: '23%',
        top: '77%',
        width: 0,
        height: 0,
      }}
    />
  </h2>
);
