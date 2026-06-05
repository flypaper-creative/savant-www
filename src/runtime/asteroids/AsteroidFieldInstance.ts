import * as THREE from 'three';

export class AsteroidFieldInstance {

  readonly group =
    new THREE.Group();

  readonly fields =
    new Map<
      string,
      THREE.InstancedMesh
    >();

  register(
    id:string,
    mesh:THREE.InstancedMesh
  ) {
    this.fields.set(
      id,
      mesh
    );

    this.group.add(
      mesh
    );
  }
}
