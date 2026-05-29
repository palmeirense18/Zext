'use client';

import type { GPUTier } from '@/lib/gpu';

interface DramaticLightingProps {
  tier: GPUTier;
}

/**
 * Lighting rig for the page-global ScissorsScene.
 *
 * IMPORTANT: directional lights are intentional. The scissors travels across
 * five different world positions as the user scrolls (Hero center → Sobre
 * right → Servicos right-bottom → Trabalhos left → Contato anchor). Spot
 * lights with distance attenuation would over-light some poses and starve
 * others (the original config of intensity:110 spots was the cause of the
 * 4th-round "black in Hero / saturated white elsewhere" bug). Directional
 * lights have parallel rays and no falloff, so every pose receives the
 * same direct illumination — the "personality" of the metal stays
 * consistent across the whole scroll journey.
 */
export const DramaticLighting = ({ tier }: DramaticLightingProps) => {
  const showFill = tier !== 'low';
  const hemiIntensity = tier === 'low' ? 0.35 : 0.55;

  return (
    <>
      {/* Key warm light — over-shoulder, hits the front of the scissors */}
      <directionalLight position={[3, 5, 4]} intensity={2.2} color={0xfff2dc} />
      {/* Front fill — ensures the camera-facing side never goes pitch-black */}
      <directionalLight position={[0, 0.5, 8]} intensity={0.9} color={0xfff5e6} />
      {/* Cool side fill — opposite-side softness so metal reads as 3D */}
      {showFill && <directionalLight position={[-3, 3, 4]} intensity={1.0} color={0xa0b8e0} />}
      {/* Cool rim — silhouette / edge separation from behind */}
      <directionalLight position={[-2.5, 3, -5]} intensity={1.1} color={0x6088c0} />
      {/* Hemisphere ambient — lifts the underside so it isn't crushed black */}
      <hemisphereLight args={[0x404858, 0x1a1612, hemiIntensity]} />
    </>
  );
};
