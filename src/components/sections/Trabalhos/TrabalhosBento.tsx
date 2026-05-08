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
    <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[180px] md:[grid-auto-flow:dense] md:gap-[clamp(0.25rem,0.5vw,0.5rem)]">
      {TRABALHOS_DATA.map((data, idx) => (
        <TrabalhosCard
          key={data.id}
          data={data}
          priority
          ref={(el) => {
            cardsRef.current[idx] = el;
          }}
        />
      ))}
    </div>
  </div>
);
