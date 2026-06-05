import * as THREE from 'three';

export class AsteroidRuntimeRoot {

  readonly root =
    new THREE.Group();

  readonly systems =
    new Map<
      string,
      THREE.Object3D
    >();

  register(
    id:string,
    object:THREE.Object3D
  ) {

    this.systems.set(
      id,
      object
    );

    this.root.add(
      object
    );
  }
}
