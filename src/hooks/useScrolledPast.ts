'use client';

import { useEffect, useState } from 'react';

export const useScrolledPast = (threshold: number): boolean => {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const handler = () => setPast(window.scrollY > threshold);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, [threshold]);

  return past;
};
