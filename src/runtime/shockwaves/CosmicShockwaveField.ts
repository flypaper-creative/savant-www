import * as THREE from 'three';

export class CosmicShockwaveField {

  readonly root =
    new THREE.Group();

  constructor() {

    for (
      let i=0;
      i<12;
      i++
    ) {

      const ring =
        new THREE.Mesh(
          new THREE.TorusGeometry(
            500 + i*400,
            8 + i,
            24,
            256
          ),
          new THREE.MeshBasicMaterial({
            color:0xffddaa,
            transparent:true,
            opacity:0.08,
            depthWrite:false
          })
        );

      ring.rotation.x =
        Math.PI * 0.5;

      this.root.add(
        ring
      );
    }
  }
}
