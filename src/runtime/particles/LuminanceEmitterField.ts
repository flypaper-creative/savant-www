import * as THREE from 'three';

export function buildLuminanceEmitterField() {

  const count =
    50000;

  const geo =
    new THREE.BufferGeometry();

  const pos =
    new Float32Array(
      count * 3
    );

  for(
    let i=0;
    i<count*3;
    i+=3
  ){

    const r =
      Math.random()*12000;

    const a =
      Math.random()*
      Math.PI*2;

    pos[i] =
      Math.cos(a)*r;

    pos[i+1] =
      Math.sin(a)*r;

    pos[i+2] =
      -Math.random()*40000;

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

      color:0xfff3cf,

      size:4,

      transparent:true,

      opacity:0.75,

      depthWrite:false

    })

  );
}
