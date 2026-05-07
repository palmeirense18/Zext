'use client';

import type { ReactNode } from 'react';
import { SmoothScroll } from '@/components/SmoothScroll';

export const Providers = ({ children }: { children: ReactNode }) => (
  <SmoothScroll>{children}</SmoothScroll>
);
