import * as THREE from "three"

export class DeepStars
{
  public points:THREE.Points

  constructor()
  {
    const count = 30000

    const pos =
    new Float32Array(
      count * 3
    )

    for(
      let i=0;
      i<count;
      i++
    )
    {
      pos[i*3+0] =
      (Math.random()-0.5)*8000

      pos[i*3+1] =
      (Math.random()-0.5)*8000

      pos[i*3+2] =
      (Math.random()-0.5)*8000
    }

    const geo =
    new THREE.BufferGeometry()

    geo.setAttribute(
      "position",
      new THREE.BufferAttribute(
        pos,
        3
      )
    )

    this.points =
    new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        size:2,
        sizeAttenuation:true
      })
    )
  }

  update(
    t:number
  )
  {
    this.points.rotation.y =
    t * 0.002
  }
}
