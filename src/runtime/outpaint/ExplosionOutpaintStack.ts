import * as THREE from 'three';

export class ExplosionOutpaintStack {

  readonly root =
    new THREE.Group();

  constructor() {

    const layers = [
      { r:1500, o:0.18 },
      { r:2500, o:0.12 },
      { r:4000, o:0.08 },
      { r:7000, o:0.05 }
    ];

    for (const layer of layers) {

      const mesh =
        new THREE.Mesh(
          new THREE.SphereGeometry(
            layer.r,
            64,
            64
          ),
          new THREE.MeshBasicMaterial({
            color:0xffbb66,
            transparent:true,
            opacity:layer.o,
            side:THREE.BackSide,
            depthWrite:false
          })
        );

      this.root.add(mesh);
    }
  }
}
