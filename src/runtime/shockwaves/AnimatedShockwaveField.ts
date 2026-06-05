import * as THREE from 'three';

export class AnimatedShockwaveField {

  readonly root =
    new THREE.Group();

  readonly rings:
    THREE.Mesh[] = [];

  constructor() {

    for (
      let i=0;
      i<24;
      i++
    ) {

      const ring =
        new THREE.Mesh(
          new THREE.TorusGeometry(
            300,
            12,
            24,
            256
          ),
          new THREE.MeshBasicMaterial({
            color:0xffddaa,
            transparent:true,
            opacity:0.12,
            depthWrite:false
          })
        );

      ring.rotation.x =
        Math.PI * 0.5;

      ring.userData.offset =
        i * 0.15;

      this.rings.push(
        ring
      );

      this.root.add(
        ring
      );
    }
  }

  update(
    time:number
  ) {

    for (
      const ring of this.rings
    ) {

      const t =
        time +
        ring.userData.offset;

      const radius =
        500 +
        (t * 3000);

      ring.scale.setScalar(
        radius / 300
      );

      const material =
        ring.material as THREE.MeshBasicMaterial;

      material.opacity =
        Math.max(
          0,
          0.18 - t * 0.02
        );

    }
  }
}
