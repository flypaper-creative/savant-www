import * as THREE from 'three';

export function buildPlasmaFilamentNetwork() {

  const group =
    new THREE.Group();

  for (
    let i=0;
    i<250;
    i++
  ) {

    const points = [];

    for (
      let j=0;
      j<8;
      j++
    ) {

      points.push(
        new THREE.Vector3(
          (Math.random()-0.5)*6000,
          (Math.random()-0.5)*6000,
          -Math.random()*15000
        )
      );
    }

    const curve =
      new THREE.CatmullRomCurve3(
        points
      );

    const geo =
      new THREE.TubeGeometry(
        curve,
        40,
        2,
        8,
        false
      );

    const mesh =
      new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({
          color:0xffbb66,
          transparent:true,
          opacity:0.04
        })
      );

    group.add(mesh);
  }

  return group;
}
