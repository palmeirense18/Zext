'use client';

import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import type { GPUTier } from '@/lib/gpu';

interface DPRControllerProps {
  tier: GPUTier;
}

const tierToDPR: Record<GPUTier, number> = {
  low: 1,
  mid: 1.5,
  high: 2,
};

export const DPRController = ({ tier }: DPRControllerProps) => {
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    const target = Math.min(tierToDPR[tier], window.devicePixelRatio);
    gl.setPixelRatio(target);
  }, [gl, tier]);

  return null;
};
