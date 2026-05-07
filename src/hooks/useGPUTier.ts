'use client';

import { useEffect, useState } from 'react';
import { type GPUTier, getTier } from '@/lib/gpu';

export const useGPUTier = (): GPUTier => {
  const [tier, setTier] = useState<GPUTier>('high');

  useEffect(() => {
    let cancelled = false;
    getTier().then((value) => {
      if (!cancelled) setTier(value);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return tier;
};
