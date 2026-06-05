import * as THREE from 'three';

export function applyExplosionShake(

  camera:
    THREE.PerspectiveCamera,

  t:number

) {

  const intensity =
    Math.max(
      0,
      1.0 - t * 0.03
    );

  camera.position.x +=
    (Math.random()-0.5) *
    intensity *
    12;

  camera.position.y +=
    (Math.random()-0.5) *
    intensity *
    12;

}
