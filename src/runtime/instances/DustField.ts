import * as THREE from 'three';

export function buildDustField(
  count:number = 8000
) {

  const geometry =
    new THREE.BufferGeometry();

  const positions =
    new Float32Array(
      count * 3
    );

  for (
    let i=0;
    i<count*3;
    i++
  ) {
    positions[i] =
      (Math.random()-0.5)
      * 1200;
  }

  geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(
      positions,
      3
    )
  );

  const material =
    new THREE.PointsMaterial({
      size:0.6,
      transparent:true,
      opacity:0.4
    });

  return new THREE.Points(
    geometry,
    material
  );
}
