'use client';

import { Volume2, VolumeX } from 'lucide-react';
import { isSoundEnabled, useSound } from '@/hooks/useSound';
import { sounds } from '@/lib/audio/sounds';

export const SoundToggle = () => {
  const { enabled, toggle } = useSound();

  const handleClick = () => {
    toggle();
    if (isSoundEnabled()) {
      sounds.toggle();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={enabled ? 'Desativar som' : 'Ativar som'}
      aria-pressed={enabled}
      className="inline-flex h-10 w-10 items-center justify-center text-current/60 transition-colors hover:text-current"
    >
      {enabled ? <Volume2 size={18} strokeWidth={1.5} /> : <VolumeX size={18} strokeWidth={1.5} />}
    </button>
  );
};
