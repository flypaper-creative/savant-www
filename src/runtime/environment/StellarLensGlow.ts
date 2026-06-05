import * as THREE from "three"

export class StellarLensGlow
{
  public mesh

  constructor()
  {
    this.mesh =
    new THREE.Mesh(
      new THREE.SphereGeometry(
        200,
        64,
        64
      ),
      new THREE.MeshBasicMaterial({
        color:0x224466,

        transparent:true,

        opacity:0.04,

        blending:
        THREE.AdditiveBlending,

        depthWrite:false,

        side:
        THREE.BackSide
      })
    )
  }

  update(
    t:number
  )
  {
    this.mesh.rotation.y =
      t * 0.002

    this.mesh.rotation.x =
      t * 0.001
  }
}
