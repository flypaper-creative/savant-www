import * as THREE from 'three';

export class ExplosionInstance {

  readonly group =
    new THREE.Group();

  age = 0;

  active = false;

  trigger() {
    this.age = 0;
    this.active = true;
  }

  update(
    dt:number
  ) {
    if (!this.active) {
      return;
    }

    this.age += dt;
  }
}
