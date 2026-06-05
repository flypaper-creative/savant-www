import * as THREE from 'three';

export function buildStellarNurseryClouds() {

  const group =
    new THREE.Group();

  for (
    let i=0;
    i<400;
    i++
  ) {

    const cloud =
      new THREE.Mesh(
        new THREE.SphereGeometry(
          250 + Math.random()*1500,
          16,
          16
        ),
        new THREE.MeshBasicMaterial({
          color:
            Math.random() > 0.5
              ? 0xff8844
              : 0x66ccff,
          transparent:true,
          opacity:0.015,
          depthWrite:false
        })
      );

    cloud.position.set(
      (Math.random()-0.5)*60000,
      (Math.random()-0.5)*60000,
      -Math.random()*80000
    );

    group.add(cloud);
  }

  return group;
}
