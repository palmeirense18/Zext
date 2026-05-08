'use client';

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { useInViewport } from '@/hooks/useInViewport';

const BarberPoleScene = dynamic(() => import('@/components/three/BarberPoleScene'), {
  ssr: false,
  loading: () => null,
});

export const TrabalhosBarberPole = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewport(ref, { rootMargin: '400px', once: true });

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      style={{ zIndex: 0, opacity: 0.25, willChange: 'opacity' }}
    >
      {inView && (
        <div style={{ width: '100%', maxWidth: '600px', aspectRatio: '1 / 1.4' }}>
          <BarberPoleScene />
        </div>
      )}
    </div>
  );
};
