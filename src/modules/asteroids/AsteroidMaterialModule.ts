import * as THREE from 'three';

export function createAsteroidMaterial() {
  return new THREE.MeshStandardMaterial({
    color: 0x7f7f7f,
    roughness: 0.95,
    metalness: 0.05
  });
}
