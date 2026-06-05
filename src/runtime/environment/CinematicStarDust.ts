import * as THREE from 'three';

export function buildStarDust() {

  const count = 15000;

  const geo =
    new THREE.BufferGeometry();

  const pos =
    new Float32Array(
      count * 3
    );

  for (
    let i=0;
    i<count*3;
    i+=3
  ) {

    pos[i] =
      (Math.random()-0.5)*40000;

    pos[i+1] =
      (Math.random()-0.5)*40000;

    pos[i+2] =
      -Math.random()*50000;
  }

  geo.setAttribute(
    'position',
    new THREE.BufferAttribute(
      pos,
      3
    )
  );

  return new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color:0xffddaa,
      size:12,
      transparent:true,
      opacity:0.6,
      depthWrite:false
    })
  );
}
