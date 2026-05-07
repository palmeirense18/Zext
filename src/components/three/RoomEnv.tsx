'use client';

import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface RoomEnvProps {
  intensity?: number;
}

/**
 * Self-contained environment map using Three's built-in RoomEnvironment.
 * Avoids fetching HDR from drei CDN — works offline, deterministic in production.
 * Provides ambient PBR reflections so metallic materials don't render black.
 */
export const RoomEnv = ({ intensity = 1.2 }: RoomEnvProps) => {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();
    const room = new RoomEnvironment();
    const envTarget = pmrem.fromScene(room, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = intensity;

    return () => {
      envTarget.texture.dispose();
      pmrem.dispose();
    };
  }, [gl, scene, intensity]);

  return null;
};
