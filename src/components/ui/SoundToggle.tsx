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
      className="inline-flex items-center justify-center p-1.5 text-current/40 transition-colors hover:text-current/80"
    >
      {enabled ? <Volume2 size={16} strokeWidth={1.5} /> : <VolumeX size={16} strokeWidth={1.5} />}
    </button>
  );
};
