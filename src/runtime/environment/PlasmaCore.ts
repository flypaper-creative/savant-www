import * as THREE from "three"

export class PlasmaCore
{
  public mesh

  constructor()
  {
    this.mesh =
    new THREE.Mesh(
      new THREE.IcosahedronGeometry(
        8,
        8
      ),
      new THREE.MeshPhysicalMaterial({
        color:0xffddaa,

        emissive:0xffaa44,

        emissiveIntensity:10,

        roughness:0.15,

        metalness:0.05,

        clearcoat:1
      })
    )
  }

  update(
    t:number
  )
  {
    this.mesh.rotation.y +=
    0.0015

    this.mesh.scale.setScalar(
      1 +
      Math.sin(
        t * 0.7
      ) *
      0.05
    )
  }
}
