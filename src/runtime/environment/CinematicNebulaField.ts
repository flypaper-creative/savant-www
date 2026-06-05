import * as THREE from 'three';

export function buildNebulaField() {

  const group =
    new THREE.Group();

  for (
    let i=0;
    i<120;
    i++
  ) {

    const mesh =
      new THREE.Mesh(
        new THREE.SphereGeometry(
          120 + Math.random()*600,
          16,
          16
        ),
        new THREE.MeshBasicMaterial({
          color:0xff8844,
          transparent:true,
          opacity:0.025,
          depthWrite:false
        })
      );

    mesh.position.set(
      (Math.random()-0.5)*25000,
      (Math.random()-0.5)*25000,
      -5000 - Math.random()*25000
    );

    group.add(mesh);
  }

  return group;
}
