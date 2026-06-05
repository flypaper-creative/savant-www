import * as THREE from 'three';

export function buildGravityWellField() {

  const mesh =
    new THREE.Mesh(

      new THREE.TorusGeometry(
        1800,
        80,
        32,
        512
      ),

      new THREE.MeshBasicMaterial({

        color:0xffffff,

        transparent:true,

        opacity:0.025,

        depthWrite:false

      })

    );

  return mesh;
}
