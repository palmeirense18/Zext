'use client';

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { useInViewport } from '@/hooks/useInViewport';

const BarberPoleScene = dynamic(() => import('@/components/three/BarberPoleScene'), {
  ssr: false,
  loading: () => null,
});

export const FooterBarberPole = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewport(ref, { rootMargin: '200px', once: true });

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative mx-auto"
      style={{
        width: '100%',
        maxWidth: '320px',
        aspectRatio: '1 / 1.4',
        marginTop: 'clamp(2rem, 6vw, 6rem)',
      }}
    >
      {inView && <BarberPoleScene />}
    </div>
  );
};
