'use client';

import { Bloom, EffectComposer } from '@react-three/postprocessing';
import type { GPUTier } from '@/lib/gpu';

interface EffectsProps {
  tier: GPUTier;
}

export const Effects = ({ tier }: EffectsProps) => {
  if (tier === 'low') return null;
  const intensity = tier === 'mid' ? 0.35 : 0.55;

  return (
    <EffectComposer>
      <Bloom intensity={intensity} luminanceThreshold={0.82} luminanceSmoothing={0.95} mipmapBlur />
    </EffectComposer>
  );
};
