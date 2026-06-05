import * as THREE from 'three';

export function updateFlythrough(

  camera:
    THREE.PerspectiveCamera,

  time:number

) {

  camera.position.z =
    400 -
    time * 50;

  camera.position.x =
    Math.sin(
      time * 0.1
    ) * 120;

  camera.position.y =
    Math.cos(
      time * 0.07
    ) * 90;

}
