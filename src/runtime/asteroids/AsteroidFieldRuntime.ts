import * as THREE from 'three';

export class AsteroidFieldRuntime {

  readonly root =
    new THREE.Group();

  readonly instanced =
    new THREE.Group();

  readonly debris =
    new THREE.Group();

  readonly dust =
    new THREE.Group();

  initialize() {

    this.root.add(
      this.instanced
    );

    this.root.add(
      this.debris
    );

    this.root.add(
      this.dust
    );
  }
}
