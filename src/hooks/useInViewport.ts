'use client';

import { type RefObject, useEffect, useState } from 'react';

interface UseInViewportOptions {
  rootMargin?: string;
  threshold?: number;
  /** Once true, never goes back to false (mount-once strategy) */
  once?: boolean;
}

export const useInViewport = (
  ref: RefObject<HTMLElement | null>,
  { rootMargin = '200px', threshold = 0, once = false }: UseInViewportOptions = {}
): boolean => {
  const [inViewport, setInViewport] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setInViewport(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInViewport(false);
        }
      },
      { rootMargin, threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, threshold, once]);

  return inViewport;
};
