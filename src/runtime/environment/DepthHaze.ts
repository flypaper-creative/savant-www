import * as THREE from "three"

export class DepthHaze
{
  public mesh: THREE.Mesh

  constructor()
  {
    this.mesh =
    new THREE.Mesh(
      new THREE.SphereGeometry(
        150,
        128,
        128
      ),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.05,
        side: THREE.BackSide,
        depthWrite: false
      })
    )
  }
}
