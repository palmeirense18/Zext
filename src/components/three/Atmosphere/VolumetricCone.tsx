'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vPos;
  void main() {
    float fadeY = smoothstep(-4.5, 4.5, vPos.y);
    float radial = 1.0 - length(vec2(vPos.x, vPos.z)) / 2.5;
    radial = clamp(radial, 0.0, 1.0);
    gl_FragColor = vec4(1.0, 0.92, 0.78, fadeY * radial * 0.13);
  }
`;

export const VolumetricCone = () => {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    []
  );

  return (
    <mesh position={[2.5, 3.5, 2.5]} rotation={[Math.PI / 2.4, 0, Math.PI / 8]} material={material}>
      <coneGeometry args={[2.5, 9, 48, 1, true]} />
    </mesh>
  );
};
