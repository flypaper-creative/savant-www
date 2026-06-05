import * as THREE from 'three';

export function createDustField() {
  const geometry = new THREE.BufferGeometry();

  const count = 2000;

  const positions = new Float32Array(
    count * 3
  );

  for (let i = 0; i < positions.length; i++) {
    positions[i] =
      (Math.random() - 0.5) * 300;
  }

  geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(
      positions,
      3
    )
  );

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size: 0.25
    })
  );
}
