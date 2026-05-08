// NOTE: Calibrated for the Trabalhos atmospheric background usage.
// Larger scale (0.4) and slower rotation (0.2 rad/s ≈ 32s/turn) so the pole
// reads as a contemplative ambient layer behind the bento grid.
export const BARBER_POLE = {
  modelPath: '/models/barbers_pole.glb',
  scale: 0.4,
  rotationSpeedRad: 0.2,
  cameraPos: [0, 0, 4] as readonly [number, number, number],
  cameraFov: 28,
} as const;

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
