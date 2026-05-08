'use client';

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { useInViewport } from '@/hooks/useInViewport';

const SalonClippersScene = dynamic(() => import('@/components/three/SalonClippersScene'), {
  ssr: false,
  loading: () => null,
});

export const ServicosClippers = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewport(ref, { rootMargin: '300px', once: true });

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative mx-auto"
      style={{
        width: '100%',
        maxWidth: '600px',
        aspectRatio: '16 / 9',
      }}
    >
      {inView && <SalonClippersScene />}
    </div>
  );
};
