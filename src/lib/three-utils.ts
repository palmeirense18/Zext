import * as THREE from 'three';

export const createZGeometry = (): THREE.ExtrudeGeometry => {
  const w = 1.6;
  const h = 1.8;
  const t = 0.5;
  const shape = new THREE.Shape();
  shape.moveTo(-w, h);
  shape.lineTo(w, h);
  shape.lineTo(w, h - t);
  shape.lineTo(-w + t * 1.2, h - t);
  shape.lineTo(w, -h + t);
  shape.lineTo(w, -h);
  shape.lineTo(-w, -h);
  shape.lineTo(-w, -h + t);
  shape.lineTo(w - t * 1.2, -h + t);
  shape.lineTo(-w, h - t);
  shape.lineTo(-w, h);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.4,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 5,
    curveSegments: 8,
  });
  geometry.center();
  return geometry;
};
