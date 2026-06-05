import * as THREE from 'three';

import {
  AsteroidRuntimeRoot
}
from '../asteroids/AsteroidRuntimeRoot';

import {
  ExplosionRuntimeRoot
}
from '../explosion/ExplosionRuntimeRoot';

export class BigBangCompositionRuntime {

  readonly scene =
    new THREE.Scene();

  readonly asteroids =
    new AsteroidRuntimeRoot();

  readonly explosion =
    new ExplosionRuntimeRoot();

  initialize() {

    this.scene.add(
      this.asteroids.root
    );

    this.scene.add(
      this.explosion.root
    );
  }
}
