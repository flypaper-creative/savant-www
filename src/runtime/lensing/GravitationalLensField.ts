import * as THREE from 'three';

export function buildLensField() {

  const ring =
    new THREE.Mesh(
      new THREE.TorusGeometry(
        1000,
        60,
        32,
        512
      ),
      new THREE.MeshBasicMaterial({
        color:0xffffff,
        transparent:true,
        opacity:0.05,
        depthWrite:false
      })
    );

  return ring;
}
