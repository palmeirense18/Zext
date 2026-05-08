export const SALON_CLIPPERS = {
  modelPath: '/models/salon_clippers.glb',
  scale: 0.0015,
  finalRotY: 0.5,
  finalRotX: -0.2,
  baseRotation: { x: -Math.PI / 2, y: 0, z: 0 },
  floatAmplitude: 0.04,
  floatFreq: 0.3,
  wobbleAmplitudeRad: 0.05,
  wobbleFreq: 0.15,
  cameraPos: [0, 0.3, 12] as readonly [number, number, number],
  cameraFov: 30,
} as const;
