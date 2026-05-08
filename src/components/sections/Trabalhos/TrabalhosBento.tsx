'use client';

import type { RefObject } from 'react';
import { TRABALHOS_DATA } from '@/lib/constants/trabalhos';
import { TrabalhosCard } from './TrabalhosCard';

interface TrabalhosBentoProps {
  cardsRef: RefObject<(HTMLAnchorElement | null)[]>;
}

export const TrabalhosBento = ({ cardsRef }: TrabalhosBentoProps) => (
  <div
    className="mx-auto w-full"
    style={{
      maxWidth: '1280px',
      paddingLeft: 'clamp(1.5rem, 5vw, 5rem)',
      paddingRight: 'clamp(1.5rem, 5vw, 5rem)',
    }}
  >
    <div
      className="grid"
      style={{
        gridTemplateColumns: 'repeat(6, 1fr)',
        gap: 'clamp(0.75rem, 1.5vw, 1.25rem)',
        gridAutoFlow: 'dense',
      }}
    >
      {TRABALHOS_DATA.map((data, idx) => (
        <TrabalhosCard
          key={data.id}
          data={data}
          index={idx}
          ref={(el) => {
            cardsRef.current[idx] = el;
          }}
        />
      ))}
    </div>
  </div>
);
