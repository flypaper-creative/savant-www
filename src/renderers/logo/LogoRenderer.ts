import * as THREE from 'three';

export class LogoRenderer {

  scene:THREE.Scene;

  logo?:THREE.Object3D;

  constructor(
    scene:THREE.Scene
  ){
    this.scene = scene;
  }

  initialize(){}

  update(){}

  render(){}

}
