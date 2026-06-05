import * as THREE from "three"

export class UniverseExpansionSystem
{
  public group =
  new THREE.Group()

  private shells:
  THREE.Mesh[] = []

  constructor()
  {
    const radii = [
      100,
      300,
      700,
      1500,
      3000
    ]

    radii.forEach(
      radius =>
      {
        const mesh =
        new THREE.Mesh(
          new THREE.SphereGeometry(
            1,
            128,
            128
          ),
          new THREE.MeshBasicMaterial({
            color:0xffffff,
            transparent:true,
            opacity:0.01,
            wireframe:false,
            depthWrite:false,
            side:THREE.DoubleSide
          })
        )

        mesh.scale.setScalar(
          radius
        )

        this.group.add(
          mesh
        )

        this.shells.push(
          mesh
        )
      }
    )
  }

  update(
    t:number
  )
  {
    this.shells.forEach(
      (
        shell,
        i
      ) =>
      {
        const speed =
        1 +
        i * 0.3

        const scale =
        1 +
        t * 0.002 * speed

        shell.scale.setScalar(
          scale *
          (100 * Math.pow(
            2.5,
            i
          ))
        )
      }
    )
  }
}
