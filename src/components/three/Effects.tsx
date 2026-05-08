'use client';

import { Bloom, EffectComposer } from '@react-three/postprocessing';
import type { GPUTier } from '@/lib/gpu';

interface EffectsProps {
  tier: GPUTier;
}

export const Effects = ({ tier }: EffectsProps) => {
  if (tier !== 'high') return null;

  return (
    <EffectComposer>
      <Bloom intensity={0.55} luminanceThreshold={0.82} luminanceSmoothing={0.95} mipmapBlur />
    </EffectComposer>
  );
};
