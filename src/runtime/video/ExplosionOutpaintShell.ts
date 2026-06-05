import * as THREE from 'three';

export function buildOutpaintShell(
  texture:THREE.Texture
) {

  const geometry =
    new THREE.SphereGeometry(
      120,
      128,
      128
    );

  const material =
    new THREE.MeshBasicMaterial({
      map:texture,
      side:THREE.BackSide,
      transparent:true
    });

  return new THREE.Mesh(
    geometry,
    material
  );
}
