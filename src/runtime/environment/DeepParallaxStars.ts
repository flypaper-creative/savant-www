import * as THREE from 'three';

export function buildDeepParallaxStars() {

  const layers =
    new THREE.Group();

  for (
    let layer=0;
    layer<5;
    layer++
  ) {

    const count =
      3000;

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
        (Math.random()-0.5) *
        80000;

      pos[i+1] =
        (Math.random()-0.5) *
        80000;

      pos[i+2] =
        -(layer+1) *
        15000;
    }

    geo.setAttribute(
      'position',
      new THREE.BufferAttribute(
        pos,
        3
      )
    );

    layers.add(

      new THREE.Points(

        geo,

        new THREE.PointsMaterial({

          color:0xffffff,

          size:
            6-layer,

          transparent:true,

          opacity:
            0.5

        })

      )

    );

  }

  return layers;
}
