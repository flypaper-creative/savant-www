import * as THREE from 'three';

import {
  AsteroidFieldRuntime
}
from './AsteroidFieldRuntime';

import {
  AsteroidBelt
}
from './RecoveredAsteroidBelt';

export class RecoveredAsteroidAdapter {

  private belt:
    AsteroidBelt;

  constructor(
    scene:THREE.Scene,
    runtime:AsteroidFieldRuntime
  ) {

    this.belt =
      new AsteroidBelt(
        scene
      );

    runtime.root.add(
      this.belt.getGroup()
    );
  }

  update() {

    this.belt.update();
  }
}
