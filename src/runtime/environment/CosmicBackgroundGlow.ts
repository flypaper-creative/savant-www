import * as THREE from "three"

export class CosmicBackgroundGlow
{
  public mesh

  constructor()
  {
    this.mesh =
    new THREE.Mesh(
      new THREE.SphereGeometry(
        5000,
        64,
        64
      ),
      new THREE.MeshBasicMaterial({
        color:0x061122,

        side:
        THREE.BackSide
      })
    )
  }
}
