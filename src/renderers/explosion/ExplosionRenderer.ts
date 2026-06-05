import * as THREE from 'three';

export class ExplosionRenderer {

  scene:THREE.Scene;

  video?:HTMLVideoElement;

  texture?:THREE.VideoTexture;

  constructor(
    scene:THREE.Scene
  ){
    this.scene = scene;
  }

  initialize(){}

  update(){}

  render(){}

}
