import * as THREE from "three"

export class DustClouds
{
  public group =
  new THREE.Group()

  constructor()
  {
    for (
      let i = 0;
      i < 200;
      i++
    )
    {
      const mesh =
      new THREE.Mesh(
        new THREE.SphereGeometry(
          5 +
          Math.random() * 20,
          24,
          24
        ),
        new THREE.MeshPhysicalMaterial({
          color: 0xff8844,
          transparent: true,
          opacity: 0.04,
          depthWrite: false
        })
      )

      mesh.position.set(
        (Math.random()-0.5)*1200,
        (Math.random()-0.5)*1200,
        (Math.random()-0.5)*1200
      )

      this.group.add(
        mesh
      )
    }
  }

  update(
    t:number
  )
  {
    this.group.rotation.y =
    t * 0.01

    this.group.rotation.x =
    t * 0.005
  }
}
