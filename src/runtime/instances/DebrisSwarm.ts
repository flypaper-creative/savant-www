import * as THREE from 'three';

export function buildDebrisSwarm(
  count:number = 20000
) {

  const geometry =
    new THREE.BufferGeometry();

  const pos =
    new Float32Array(
      count * 3
    );

  for (
    let i=0;
    i<count*3;
    i++
  ) {
    pos[i] =
      (Math.random()-0.5)
      * 3000;
  }

  geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(
      pos,
      3
    )
  );

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size:0.3,
      transparent:true,
      opacity:0.7
    })
  );
}
