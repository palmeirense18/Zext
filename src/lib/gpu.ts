import { getGPUTier, type TierResult } from 'detect-gpu';

export type GPUTier = 'low' | 'mid' | 'high';

const mapTier = (result: TierResult): GPUTier => {
  if (result.tier <= 1) return 'low';
  if (result.tier === 2) return 'mid';
  return 'high';
};

let cached: Promise<GPUTier> | null = null;

export const getTier = (): Promise<GPUTier> => {
  if (typeof window === 'undefined') {
    return Promise.resolve('high');
  }
  if (!cached) {
    cached = getGPUTier({ benchmarksURL: undefined })
      .then(mapTier)
      .catch(() => 'mid' as GPUTier);
  }
  return cached;
};
