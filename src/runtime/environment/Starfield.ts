import * as THREE from "three"

export class Starfield
{
  public object

  constructor()
  {
    const geometry =
    new THREE.BufferGeometry()

    const positions =
    new Float32Array(
      200000 * 3
    )

    for (
      let i = 0;
      i < positions.length;
      i++
    )
    {
      positions[i] =
      (Math.random()-0.5)
      * 8000
    }

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(
        positions,
        3
      )
    )

    const material =
    new THREE.PointsMaterial({
      size: 1.2
    })

    this.object =
    new THREE.Points(
      geometry,
      material
    )
  }
}
