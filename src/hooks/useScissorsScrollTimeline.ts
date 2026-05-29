'use client';

import { useGSAP } from '@gsap/react';
import { useThree } from '@react-three/fiber';
import { type RefObject, useRef } from 'react';
import * as THREE from 'three';
import {
  SCISSORS_ANCHOR_ATTR,
  SCISSORS_ANCHOR_IDS,
  SCISSORS_CTA_POSE,
  SCISSORS_HERO_POSE,
  SCISSORS_MOBILE_X_MULTIPLIER,
  SCISSORS_PHASES,
  SCISSORS_SERVICOS_POSE,
  SCISSORS_SOBRE_POSE,
  SCISSORS_TRABALHOS_POSE,
  type ScissorsAnchorId,
  type ScissorsPose,
} from '@/lib/constants/scissors';
import { ensureGsapPlugins, gsap } from '@/lib/gsap';

interface UseScissorsScrollTimelineOptions {
  groupRef: RefObject<THREE.Group | null>;
  freeMotionRef: RefObject<boolean>;
  reducedMotion: boolean;
  isMobile: boolean;
  /** Ready means the scissors mesh has been added to the scene + materials wired. */
  ready: boolean;
}

const cloneWithMobileX = (pose: ScissorsPose, isMobile: boolean): ScissorsPose =>
  isMobile ? { ...pose, x: pose.x * SCISSORS_MOBILE_X_MULTIPLIER } : pose;

/**
 * Drives the scissors across five anchored phases (Hero → Sobre →
 * Serviços → Trabalhos → CTA). Each anchor's world coord is recomputed
 * EVERY scroll tick by unprojecting the anchor element's live viewport
 * rect, so the scissors follows the DOM content as the user scrolls — it
 * travels in with a section and exits upward with it, never frozen at
 * viewport center. The full pose (position, rotation, AND scale) is
 * computed deterministically inside onUpdate via manual lerp; there are
 * no GSAP property tweens, so scrub lag can never leave the scissors
 * short of its final rotation/scale.
 *
 * Anchor selectors: `[data-scissors-anchor="sobre" | "servicos" |
 * "trabalhos" | "cta"]`. Missing anchors fall back to the pose constants
 * so a dev build never crashes mid-scroll.
 *
 * Past progress 0.75 (toCta.end) the scissors lerps no further and holds
 * the CTA pose, which keeps following the CTA anchor through the rest of
 * the scroll (Contato body + footer) since the world coord still tracks
 * the live rect.
 */
export const useScissorsScrollTimeline = ({
  groupRef,
  freeMotionRef,
  reducedMotion,
  isMobile,
  ready,
}: UseScissorsScrollTimelineOptions): void => {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);
  // Preallocated scratch vectors — avoids per-frame allocation in the
  // anchor unproject path (runs on every Lenis-driven scroll tick).
  const tmpV3 = useRef(new THREE.Vector3());
  const tmpCamPos = useRef(new THREE.Vector3());

  useGSAP(
    () => {
      if (!ready || reducedMotion) return;
      ensureGsapPlugins();
      const group = groupRef.current;
      if (!group) return;

      const fallback: Record<ScissorsAnchorId, ScissorsPose> = {
        sobre: cloneWithMobileX(SCISSORS_SOBRE_POSE, isMobile),
        servicos: cloneWithMobileX(SCISSORS_SERVICOS_POSE, isMobile),
        trabalhos: cloneWithMobileX(SCISSORS_TRABALHOS_POSE, isMobile),
        cta: SCISSORS_CTA_POSE,
      };

      // PER-TICK world coord — anchor follows real DOM position in viewport.
      // No pre-compute, no ndcY=0 trick: the scissors moves with the scroll
      // because the anchor element moves with the scroll. When the user
      // scrolls past an anchor, the scissors naturally exits with the
      // content. No freeze, no "stuck at viewport center" artifact.
      const currentWorld: Record<ScissorsAnchorId, THREE.Vector2> = {
        sobre: new THREE.Vector2(fallback.sobre.x, fallback.sobre.y),
        servicos: new THREE.Vector2(fallback.servicos.x, fallback.servicos.y),
        trabalhos: new THREE.Vector2(fallback.trabalhos.x, fallback.trabalhos.y),
        cta: new THREE.Vector2(fallback.cta.x, fallback.cta.y),
      };

      const computeAnchorWorld = (id: ScissorsAnchorId): void => {
        const el = document.querySelector<HTMLElement>(`[${SCISSORS_ANCHOR_ATTR}="${id}"]`);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const ndcX = (centerX / window.innerWidth) * 2 - 1;
        const ndcY = -((centerY / window.innerHeight) * 2 - 1);
        const v = tmpV3.current.set(ndcX, ndcY, 0).unproject(camera);
        const cam = tmpCamPos.current.copy(camera.position);
        const dir = v.sub(cam).normalize();
        if (Math.abs(dir.z) < 1e-6) return;
        const distance = -camera.position.z / dir.z;
        const worldPoint = tmpCamPos.current
          .copy(camera.position)
          .add(dir.multiplyScalar(distance));
        currentWorld[id].set(worldPoint.x, worldPoint.y);
      };

      const easePower3InOut = (t: number): number =>
        t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;

      const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

      const lerpPose = (
        from: { x: number; y: number; rotX: number; rotY: number; rotZ: number; scale: number },
        to: { x: number; y: number; rotX: number; rotY: number; rotZ: number; scale: number },
        t: number
      ) => ({
        x: lerp(from.x, to.x, t),
        y: lerp(from.y, to.y, t),
        rotX: lerp(from.rotX, to.rotX, t),
        rotY: lerp(from.rotY, to.rotY, t),
        rotZ: lerp(from.rotZ, to.rotZ, t),
        scale: lerp(from.scale, to.scale, t),
      });

      const poseAt = (id: ScissorsAnchorId | 'hero') => {
        if (id === 'hero') {
          return {
            x: SCISSORS_HERO_POSE.x,
            y: SCISSORS_HERO_POSE.y,
            rotX: SCISSORS_HERO_POSE.rotX,
            rotY: SCISSORS_HERO_POSE.rotY,
            rotZ: SCISSORS_HERO_POSE.rotZ,
            scale: SCISSORS_HERO_POSE.scale,
          };
        }
        const fb = fallback[id];
        return {
          x: currentWorld[id].x,
          y: currentWorld[id].y,
          rotX: fb.rotX,
          rotY: fb.rotY,
          rotZ: fb.rotZ,
          scale: fb.scale,
        };
      };

      const ph = SCISSORS_PHASES;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;

            freeMotionRef.current = p < ph.toSobre.start;

            // Refresh ALL anchor world coords every tick (viewport-relative).
            // This makes the scissors follow the DOM elements as user scrolls.
            for (const id of SCISSORS_ANCHOR_IDS) computeAnchorWorld(id);

            let from: ReturnType<typeof poseAt>;
            let to: ReturnType<typeof poseAt>;
            let factor: number;

            if (p < ph.toSobre.start) {
              from = to = poseAt('hero');
              factor = 0;
            } else if (p < ph.toSobre.end) {
              from = poseAt('hero');
              to = poseAt('sobre');
              factor = (p - ph.toSobre.start) / (ph.toSobre.end - ph.toSobre.start);
            } else if (p < ph.toServicos.start) {
              from = to = poseAt('sobre');
              factor = 0;
            } else if (p < ph.toServicos.end) {
              from = poseAt('sobre');
              to = poseAt('servicos');
              factor = (p - ph.toServicos.start) / (ph.toServicos.end - ph.toServicos.start);
            } else if (p < ph.toTrabalhos.start) {
              from = to = poseAt('servicos');
              factor = 0;
            } else if (p < ph.toTrabalhos.end) {
              from = poseAt('servicos');
              to = poseAt('trabalhos');
              factor = (p - ph.toTrabalhos.start) / (ph.toTrabalhos.end - ph.toTrabalhos.start);
            } else if (p < ph.toCta.start) {
              from = to = poseAt('trabalhos');
              factor = 0;
            } else if (p < ph.toCta.end) {
              from = poseAt('trabalhos');
              to = poseAt('cta');
              factor = (p - ph.toCta.start) / (ph.toCta.end - ph.toCta.start);
            } else {
              from = to = poseAt('cta');
              factor = 0;
            }

            const t = easePower3InOut(Math.max(0, Math.min(1, factor)));
            const pose = lerpPose(from, to, t);

            group.position.set(pose.x, pose.y, 0);
            group.rotation.set(pose.rotX, pose.rotY, pose.rotZ);
            group.scale.setScalar(pose.scale);
            invalidate();
          },
        },
      });

      return () => {
        tl.kill();
      };
    },
    { dependencies: [ready, reducedMotion, isMobile, size.width, size.height] }
  );
};
