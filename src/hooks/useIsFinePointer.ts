'use client';

import { useEffect, useState } from 'react';

export const useIsFinePointer = (): boolean => {
  const [fine, setFine] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setFine(mq.matches);
    const handler = (event: MediaQueryListEvent) => setFine(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return fine;
};
