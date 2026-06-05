import * as THREE from "three"

export class HDRCore
{
  public mesh

  constructor()
  {
    this.mesh =
    new THREE.Mesh(
      new THREE.IcosahedronGeometry(
        12,
        8
      ),
      new THREE.MeshPhysicalMaterial({
        color:0xffe0aa,

        emissive:0xffaa55,

        emissiveIntensity:15,

        roughness:0.1,

        metalness:0,

        clearcoat:1
      })
    )
  }

  update(
    t:number
  )
  {
    this.mesh.rotation.y +=
    0.002

    const pulse =
      1 +
      Math.sin(
        t * 0.5
      ) *
      0.08

    this.mesh.scale.setScalar(
      pulse
    )
  }
}
