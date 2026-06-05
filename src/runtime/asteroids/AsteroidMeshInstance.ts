import * as THREE from 'three';

export class AsteroidMeshInstance {

  readonly id:string;

  readonly mesh:THREE.Object3D;

  readonly shard:string;

  constructor(
    id:string,
    mesh:THREE.Object3D,
    shard:string
  ) {
    this.id = id;
    this.mesh = mesh;
    this.shard = shard;
  }
}
