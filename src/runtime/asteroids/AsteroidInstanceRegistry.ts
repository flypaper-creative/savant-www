import * as THREE from 'three';

export interface AsteroidInstance {

  id:string;

  shard:string;

  object:THREE.Object3D;
}

export class AsteroidInstanceRegistry {

  private readonly registry =
    new Map<
      string,
      AsteroidInstance
    >();

  register(
    instance:AsteroidInstance
  ) {
    this.registry.set(
      instance.id,
      instance
    );
  }

  all() {
    return [
      ...this.registry.values()
    ];
  }
}
