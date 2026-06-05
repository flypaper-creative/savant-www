import * as THREE from "three"

export class EnergyShell
{
  public mesh:
  THREE.Mesh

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
        color:0xffffff,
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
    const r =
      20 +
      t * 8

    this.mesh.scale.setScalar(
      r
    )

    const material =
    this.mesh.material

    if(
      material instanceof
      THREE.MeshBasicMaterial
    )
    {
      material.opacity =
      Math.max(
        0,
        0.08 -
        t * 0.0002
      )
    }
  }
}
