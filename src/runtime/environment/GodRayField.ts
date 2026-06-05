import * as THREE from "three"

export class GodRayField
{
  public group =
  new THREE.Group()

  constructor()
  {
    for(
      let i=0;
      i<200;
      i++
    )
    {
      const mesh =
      new THREE.Mesh(
        new THREE.PlaneGeometry(
          4,
          400
        ),
        new THREE.MeshBasicMaterial({
          color:0xfff0cc,
          transparent:true,
          opacity:0.015,
          depthWrite:false,
          blending:
          THREE.AdditiveBlending
        })
      )

      mesh.position.set(
        0,
        0,
        0
      )

      mesh.rotation.z =
      Math.random() *
      Math.PI * 2

      mesh.rotation.x =
      (
        Math.random() -
        0.5
      ) *
      Math.PI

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
    t * 0.02

    this.group.rotation.x =
    t * 0.01
  }
}
