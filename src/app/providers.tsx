'use client';

import dynamic from 'next/dynamic';
import type { ReactNode } from 'react';
import { SmoothScroll } from '@/components/SmoothScroll';

// Page-global 3D canvas (fixed, behind content). Holds the scissors that
// travels across all sections as the user scrolls. Lazy-loaded so the
// initial JS bundle stays lean and the Hero markup renders without
// waiting on Three.js to evaluate.
const ScissorsScene = dynamic(
  () => import('@/components/three/ScissorsScene').then((m) => m.ScissorsScene),
  { ssr: false, loading: () => null }
);

export const Providers = ({ children }: { children: ReactNode }) => (
  <SmoothScroll>
    <ScissorsScene />
    {children}
  </SmoothScroll>
);
