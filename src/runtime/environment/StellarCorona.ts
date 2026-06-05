import * as THREE from "three"

export class StellarCorona
{
  public mesh

  constructor()
  {
    this.mesh =
    new THREE.Mesh(
      new THREE.SphereGeometry(
        14,
        128,
        128
      ),
      new THREE.MeshBasicMaterial({
        color:0xffbb66,

        transparent:true,

        opacity:0.08,

        blending:
        THREE.AdditiveBlending,

        depthWrite:false
      })
    )
  }

  update(
    t:number
  )
  {
    const s =
      1 +
      Math.sin(
        t * 0.4
      ) *
      0.12

    this.mesh.scale.setScalar(
      s
    )
  }
}
