import * as THREE from "three"

export class HyperStarfield
{
  public points

  constructor()
  {
    const count =
    75000

    const positions =
    new Float32Array(
      count * 3
    )

    for(
      let i=0;
      i<count;
      i++
    )
    {
      positions[i*3+0] =
      (Math.random()-0.5)
      * 8000

      positions[i*3+1] =
      (Math.random()-0.5)
      * 8000

      positions[i*3+2] =
      (Math.random()-0.5)
      * 8000
    }

    const geometry =
    new THREE.BufferGeometry()

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(
        positions,
        3
      )
    )

    const material =
    new THREE.PointsMaterial({
      size:2,

      color:0xffffff,

      transparent:true,

      opacity:0.9
    })

    this.points =
    new THREE.Points(
      geometry,
      material
    )
  }

  update(
    t:number
  )
  {
    this.points.rotation.y =
      t * 0.0002
  }
}
