import * as THREE from "three"

export class ExpandingShell
{
  public mesh:THREE.Mesh

  constructor()
  {
    this.mesh =
    new THREE.Mesh(
      new THREE.SphereGeometry(
        1,
        128,
        128
      ),
      new THREE.MeshBasicMaterial({
        color:0xffaa66,
        transparent:true,
        opacity:0.06,
        side:THREE.DoubleSide,
        depthWrite:false
      })
    )
  }

  update(
    t:number
  )
  {
    const r =
    40 +
    Math.sin(
      t * 0.1
    ) * 10

    this.mesh.scale.set(
      r,
      r,
      r
    )
  }
}
