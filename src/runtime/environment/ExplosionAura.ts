import * as THREE from "three"

export class ExplosionAura
{
  public group =
  new THREE.Group()

  constructor()
  {
    for (
      let i = 0;
      i < 32;
      i++
    )
    {
      const mesh =
      new THREE.Mesh(
        new THREE.SphereGeometry(
          120 + i * 12,
          64,
          64
        ),
        new THREE.MeshPhysicalMaterial({
          color: 0xffaa55,
          transparent: true,
          opacity: 0.015,
          depthWrite: false
        })
      )

      this.group.add(
        mesh
      )
    }
  }

  update(
    t:number
  )
  {
    this.group.children.forEach(
      (
        mesh,
        i
      ) =>
      {
        const s =
        1 +
        Math.sin(
          t * 0.25 +
          i * 0.5
        ) * 0.25

        mesh.scale.set(
          s,
          s,
          s
        )
      }
    )
  }
}
