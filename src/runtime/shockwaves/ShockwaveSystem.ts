import * as THREE from "three"

export class ShockwaveSystem
{
  public group =
  new THREE.Group()

  constructor()
  {
    for(
      let i=0;
      i<6;
      i++
    )
    {
      const mesh =
      new THREE.Mesh(
        new THREE.TorusGeometry(
          18+i*4,
          0.2,
          32,
          256
        ),
        new THREE.MeshBasicMaterial({
          color:0xffffff,
          transparent:true,
          opacity:0.4
        })
      )

      this.group.add(mesh)
    }
  }

  update(
    t:number
  )
  {
    this.group.children.forEach(
      (
        ring,
        i
      ) =>
      {
        const s =
        1 +
        (
          (
            t*0.35 +
            i*0.2
          )
          % 4
        )

        ring.scale.set(
          s,
          s,
          s
        )
      }
    )
  }
}
