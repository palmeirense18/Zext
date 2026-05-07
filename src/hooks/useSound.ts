'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'zext-sound-enabled';

const listeners = new Set<(enabled: boolean) => void>();
let currentValue = false;
let hydrated = false;

const setGlobal = (val: boolean): void => {
  if (currentValue === val) return;
  currentValue = val;
  for (const listener of listeners) listener(val);
};

const hydrateFromStorage = (): void => {
  if (hydrated || typeof window === 'undefined') return;
  hydrated = true;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === '1') setGlobal(true);
  } catch {
    // localStorage unavailable (private mode); silently keep default off
  }
};

export const isSoundEnabled = (): boolean => currentValue;

export const useSound = () => {
  const [enabled, setEnabled] = useState(currentValue);

  useEffect(() => {
    hydrateFromStorage();
    setEnabled(currentValue);
    const listener = (v: boolean) => setEnabled(v);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const toggle = useCallback(() => {
    const next = !currentValue;
    setGlobal(next);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
      } catch {
        // ignore
      }
    }
  }, []);

  return { enabled, toggle } as const;
};
