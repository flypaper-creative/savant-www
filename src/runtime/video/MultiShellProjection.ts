import * as THREE from 'three';

export function buildMultiShellProjection(
  texture:THREE.Texture
){

  const group =
    new THREE.Group();

  const radii = [

    1500,
    3000,
    6000,
    12000

  ];

  for(
    const r of radii
  ){

    const shell =
      new THREE.Mesh(

        new THREE.SphereGeometry(
          r,
          64,
          64
        ),

        new THREE.MeshBasicMaterial({

          map:texture,

          transparent:true,

          opacity:
            r===1500
              ?1.0
              :0.15,

          side:
            THREE.BackSide,

          depthWrite:false,

          blending:
            THREE.AdditiveBlending

        })

      );

    group.add(
      shell
    );

  }

  return group;
}
