'use client';

import type { RefObject } from 'react';
import { MANIFESTO_STATEMENTS } from '@/lib/constants/sobre';

interface SobreManifestoProps {
  eyebrowRef: RefObject<HTMLDivElement | null>;
  linesRef: RefObject<(HTMLElement | null)[]>;
}

export const SobreManifesto = ({ eyebrowRef, linesRef }: SobreManifestoProps) => (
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
      className="mb-12 flex items-center gap-3 font-sans font-normal text-[var(--color-sobre-muted)] md:mb-20"
      style={{ fontSize: '11px', letterSpacing: '0.28em', textTransform: 'uppercase' }}
    >
      <span>(Sobre)</span>
      <span aria-hidden>●</span>
      <span>01 / 04</span>
    </div>

    <ol className="flex list-none flex-col" style={{ gap: 'clamp(0.5rem, 1.5vw, 1.5rem)' }}>
      {MANIFESTO_STATEMENTS.map((item, idx) => (
        <li key={item.num}>
          <h2
            ref={(el) => {
              linesRef.current[idx] = el;
            }}
            className="flex items-baseline gap-[0.4em] font-display font-light"
            style={{
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: 'var(--color-sobre-fg)',
            }}
          >
            <span
              className="font-display font-normal text-[var(--color-sobre-accent)]"
              style={{ fontSize: '0.22em', alignSelf: 'flex-start', lineHeight: 'inherit' }}
            >
              {item.num}
            </span>
            <span>{item.text}</span>
          </h2>
        </li>
      ))}
    </ol>
  </div>
);
