import * as THREE from "three"

export class Galaxy
{
  public object

  constructor()
  {
    const count =
    500000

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
      const r =
      Math.random() * 3000

      const a =
      Math.random() *
      Math.PI * 2

      positions[i*3+0] =
      Math.cos(a) * r

      positions[i*3+1] =
      (
        Math.random()-0.5
      ) * 200

      positions[i*3+2] =
      Math.sin(a) * r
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

    this.object =
    new THREE.Points(
      geometry,
      new THREE.PointsMaterial({
        size:0.75
      })
    )
  }
}
