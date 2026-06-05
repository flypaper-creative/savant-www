import * as THREE from 'three';

export class AsteroidInstance {

  constructor(
    public readonly id:string,
    public readonly mesh:THREE.Object3D
  ) {}

  lineage:string[] = [];

  dependencies:string[] = [];

  relationships:string[] = [];
}
