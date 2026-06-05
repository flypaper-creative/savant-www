import * as THREE from 'three';

export function buildCosmicBackground() {

  return new THREE.Mesh(
    new THREE.SphereGeometry(
      90000,
      64,
      64
    ),
    new THREE.MeshBasicMaterial({
      color:0x040608,
      side:THREE.BackSide
    })
  );
}
