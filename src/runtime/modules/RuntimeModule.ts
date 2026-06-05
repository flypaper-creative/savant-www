import * as THREE from 'three';

export interface RuntimeModule {

  mount(
    scene:THREE.Scene
  ):void;

  update?(
    dt:number,
    et:number
  ):void;

}
