import * as THREE from "three"

export class Nebula
{
  public mesh

  constructor()
  {
    this.mesh =
    new THREE.Mesh(
      new THREE.SphereGeometry(
        3000,
        128,
        128
      ),
      new THREE.MeshBasicMaterial({
        color:0x111122,
        side:
        THREE.BackSide,
        transparent:true,
        opacity:0.9
      })
    )
  }
}
