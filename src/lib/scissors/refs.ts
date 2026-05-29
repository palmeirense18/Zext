import { createRef, type MutableRefObject, type RefObject } from 'react';
import type * as THREE from 'three';

export type StandardLikeMaterial = THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;

// Module-level singletons. The global ScissorsScene mounts the scissors and
// populates these; Hero (overlay-only) and useHeroTimeline read from them so
// the reveal animation still targets the live group + materials. The travel
// timeline (useScissorsScrollTimeline) also reads from these refs.
export const scissorsGroupRef: RefObject<THREE.Group | null> = createRef<THREE.Group>();
export const scissorsMaterialsRef: MutableRefObject<StandardLikeMaterial[]> = {
  current: [],
};
export const scissorsFreeMotionRef: MutableRefObject<boolean> = { current: false };

// Ready signal — flips true after the Razor finishes loading + tuning
// materials. Hero subscribes via useSyncExternalStore so the reveal
// animation only runs once the live materials are wired up.
let readyValue = false;
const readySubscribers = new Set<() => void>();

export const scissorsReady = {
  get: (): boolean => readyValue,
  set: (next: boolean): void => {
    if (readyValue === next) return;
    readyValue = next;
    for (const cb of readySubscribers) cb();
  },
  subscribe: (cb: () => void): (() => void) => {
    readySubscribers.add(cb);
    return () => {
      readySubscribers.delete(cb);
    };
  },
};
