import * as THREE from "three"

export class FogShells
{
  public group =
  new THREE.Group()

  constructor()
  {
    for (
      let i = 0;
      i < 12;
      i++
    )
    {
      const shell =
      new THREE.Mesh(
        new THREE.SphereGeometry(
          20 + i * 4,
          64,
          64
        ),
        new THREE.MeshBasicMaterial({
          color: 0xff8844,
          transparent: true,
          opacity: 0.025,
          depthWrite: false
        })
      )

      this.group.add(
        shell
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
        index
      ) =>
      {
        const scale =
        1 +
        Math.sin(
          t * 0.4 +
          index
        ) * 0.15

        mesh.scale.set(
          scale,
          scale,
          scale
        )
      }
    )
  }
}
