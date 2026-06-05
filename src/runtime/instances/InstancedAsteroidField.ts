import * as THREE from 'three';

export function buildAsteroidField(
  count:number
) {

  const geometry =
    new THREE.IcosahedronGeometry(
      1,
      2
    );

  const material =
    new THREE.MeshStandardMaterial({
      roughness:0.95,
      metalness:0.05
    });

  const mesh =
    new THREE.InstancedMesh(
      geometry,
      material,
      count
    );

  const dummy =
    new THREE.Object3D();

  for (
    let i=0;
    i<count;
    i++
  ) {

    dummy.position.set(
      (Math.random()-0.5)*300,
      (Math.random()-0.5)*150,
      (Math.random()-0.5)*500
    );

    const s =
      0.5 +
      Math.random()*8;

    dummy.scale.setScalar(s);

    dummy.rotation.set(
      Math.random()*Math.PI,
      Math.random()*Math.PI,
      Math.random()*Math.PI
    );

    dummy.updateMatrix();

    mesh.setMatrixAt(
      i,
      dummy.matrix
    );
  }

  mesh.instanceMatrix.needsUpdate =
    true;

  return mesh;
}
