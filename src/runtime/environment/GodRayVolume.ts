import * as THREE from 'three';

export function buildGodRayVolume() {

  const group =
    new THREE.Group();

  for (
    let i=0;
    i<80;
    i++
  ) {

    const mesh =
      new THREE.Mesh(
        new THREE.CylinderGeometry(
          10,
          120,
          12000,
          12,
          1,
          true
        ),
        new THREE.MeshBasicMaterial({
          color:0xfff0cc,
          transparent:true,
          opacity:0.02,
          depthWrite:false
        })
      );

    mesh.position.z =
      -5000 -
      Math.random()*10000;

    mesh.rotation.x =
      Math.random()*Math.PI;

    mesh.rotation.z =
      Math.random()*Math.PI;

    group.add(mesh);
  }

  return group;
}
