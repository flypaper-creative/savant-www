import * as THREE from 'three';

export class AsteroidMotionModule {
  update(
    mesh: THREE.Object3D,
    dt: number
  ) {
    mesh.rotation.x += dt * 0.2;
    mesh.rotation.y += dt * 0.3;
  }
}
