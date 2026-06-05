import * as THREE from 'three';

export function distributeAsteroids(
  count: number,
  radius: number
): THREE.Vector3[] {

  const positions: THREE.Vector3[] = [];

  for (let i = 0; i < count; i++) {
    positions.push(
      new THREE.Vector3(
        (Math.random() - 0.5) * radius,
        (Math.random() - 0.5) * radius * 0.25,
        (Math.random() - 0.5) * radius
      )
    );
  }

  return positions;
}
