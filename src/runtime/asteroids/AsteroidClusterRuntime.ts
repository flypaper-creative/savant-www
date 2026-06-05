import * as THREE from 'three';

export class AsteroidClusterRuntime {

  readonly root =
    new THREE.Group();

  readonly clusters =
    new Map<
      string,
      THREE.Group
    >();

  createCluster(
    id:string
  ) {

    const group =
      new THREE.Group();

    this.clusters.set(
      id,
      group
    );

    this.root.add(
      group
    );

    return group;
  }
}
