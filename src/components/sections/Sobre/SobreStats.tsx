'use client';

import type { RefObject } from 'react';
import { SOBRE_STATS } from '@/lib/constants/sobre';

interface SobreStatsProps {
  statsRef: RefObject<(HTMLDivElement | null)[]>;
}

export const SobreStats = ({ statsRef }: SobreStatsProps) => (
  <div
    className="mx-auto w-full"
    style={{
      maxWidth: '1280px',
      paddingLeft: 'clamp(1.5rem, 5vw, 5rem)',
      paddingRight: 'clamp(1.5rem, 5vw, 5rem)',
      marginTop: 'clamp(4rem, 8vw, 8rem)',
    }}
  >
    <div
      aria-hidden
      style={{
        height: '1px',
        backgroundColor: 'var(--color-sobre-line)',
        marginBottom: 'clamp(2.5rem, 4vw, 4rem)',
      }}
    />

    <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 'clamp(2rem, 4vw, 4rem)' }}>
      {SOBRE_STATS.map((stat, idx) => (
        <div
          key={stat.label1}
          ref={(el) => {
            statsRef.current[idx] = el;
          }}
          className="flex flex-col"
        >
          <div
            className="mb-3 font-display font-light"
            style={{
              fontSize: 'clamp(3.5rem, 6vw, 5.5rem)',
              lineHeight: 0.9,
              letterSpacing: '-0.03em',
              color: 'var(--color-sobre-fg)',
            }}
          >
            {stat.number}
          </div>
          <div
            className="font-sans font-medium"
            style={{
              fontSize: '11px',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: 'var(--color-sobre-muted)',
              lineHeight: 1.5,
            }}
          >
            <span className="block">{stat.label1}</span>
            <span className="block">{stat.label2}</span>
          </div>
        </div>
      ))}
    </div>

    <div
      aria-hidden
      style={{
        height: '1px',
        backgroundColor: 'var(--color-sobre-line)',
        marginTop: 'clamp(2.5rem, 4vw, 4rem)',
      }}
    />
  </div>
);
