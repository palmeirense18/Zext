'use client';

import type { GPUTier } from '@/lib/gpu';

interface DramaticLightingProps {
  tier: GPUTier;
}

export const DramaticLighting = ({ tier }: DramaticLightingProps) => {
  const showFill = tier !== 'low';
  const hemiIntensity = tier === 'low' ? 0.25 : 0.4;

  return (
    <>
      <spotLight
        position={[4.5, 7, 5.5]}
        target-position={[0.5, 0.2, 0]}
        intensity={110}
        angle={Math.PI / 4.5}
        penumbra={0.5}
        decay={1.4}
        distance={28}
        color={0xfff2dc}
      />
      {showFill && (
        <spotLight
          position={[-4, 4, 5]}
          target-position={[0, 0, 0]}
          intensity={35}
          angle={Math.PI / 4}
          penumbra={0.6}
          decay={1.6}
          distance={24}
          color={0xa0b8e0}
        />
      )}
      <directionalLight position={[-4, 2.5, -5]} intensity={1.8} color={0x6088c0} />
      <hemisphereLight args={[0x404858, 0x000000, hemiIntensity]} />
    </>
  );
};
