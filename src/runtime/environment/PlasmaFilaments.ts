import * as THREE from "three"

export class PlasmaFilaments
{
  public group =
  new THREE.Group()

  constructor()
  {
    for (
      let i = 0;
      i < 500;
      i++
    )
    {
      const mesh =
      new THREE.Mesh(
        new THREE.CylinderGeometry(
          0.05,
          0.05,
          5 + Math.random() * 20,
          8
        ),
        new THREE.MeshBasicMaterial({
          color: 0xffcc88
        })
      )

      mesh.position.set(
        (Math.random()-0.5)*1000,
        (Math.random()-0.5)*1000,
        (Math.random()-0.5)*1000
      )

      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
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
    this.group.rotation.y =
    t * 0.02
  }
}
