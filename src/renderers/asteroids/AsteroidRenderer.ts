import * as THREE from 'three';

export class AsteroidRenderer {

  scene:THREE.Scene;

  mesh?:THREE.InstancedMesh;

  constructor(
    scene:THREE.Scene
  ){
    this.scene = scene;
  }

  initialize(){}

  update(){}

  render(){}

}
