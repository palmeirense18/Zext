import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

let registered = false;

export const ensureGsapPlugins = (): void => {
  if (registered || typeof window === 'undefined') return;
  gsap.registerPlugin(SplitText, ScrollTrigger);
  registered = true;
};

export { gsap, ScrollTrigger, SplitText };
