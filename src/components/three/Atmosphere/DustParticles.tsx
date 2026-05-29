'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { type RefObject, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

interface DustParticlesProps {
  count: number;
  /**
   * Optional gate — when provided and `.current` is false, the dust loop
   * skips its frame update and stops invalidating. Used so the scroll-driven
   * scissors travel (which sets freeMotion=false outside the Hero window)
   * can pause the always-on demand render and free up GPU during scroll.
   */
  activeRef?: RefObject<boolean>;
}

const SPREAD_X = 12;
const SPREAD_Y = 10;
const SPREAD_Z = 6;

export const DustParticles = ({ count, activeRef }: DustParticlesProps) => {
  const pointsRef = useRef<THREE.Points>(null);
  const invalidate = useThree((state) => state.invalidate);
  const gl = useThree((state) => state.gl);
  const visibleRef = useRef(true);

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * SPREAD_X;
      pos[i * 3 + 1] = (Math.random() - 0.5) * SPREAD_Y;
      pos[i * 3 + 2] = (Math.random() - 0.5) * SPREAD_Z;
      spd[i] = 0.05 + Math.random() * 0.12;
    }
    return { positions: pos, speeds: spd };
  }, [count]);

  useEffect(() => {
    const canvas = gl.domElement;
    if (!canvas || typeof window === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const wasVisible = visibleRef.current;
        visibleRef.current = entry.isIntersecting;
        if (!wasVisible && entry.isIntersecting) invalidate();
      },
      { rootMargin: '100px', threshold: 0 }
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [gl, invalidate]);

  useFrame((_, delta) => {
    if (!visibleRef.current) return;
    if (activeRef && !activeRef.current) return;
    const points = pointsRef.current;
    if (!points) return;
    const attr = points.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const idx = i * 3 + 1;
      const speed = speeds[i] ?? 0.08;
      const next = (arr[idx] ?? 0) + delta * speed;
      arr[idx] = next > SPREAD_Y / 2 ? -SPREAD_Y / 2 : next;
    }
    attr.needsUpdate = true;
    invalidate();
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={0xfff0d8}
        size={0.025}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};
