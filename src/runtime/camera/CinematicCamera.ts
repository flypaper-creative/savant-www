import * as THREE from "three"

export class CinematicCamera
{
  update(
    camera:
    THREE.PerspectiveCamera,
    t:number
  )
  {
    camera.position.x =
    Math.sin(
      t * 0.12
    ) * 12

    camera.position.y =
    Math.cos(
      t * 0.09
    ) * 4

    camera.position.z =
    80 +
    Math.sin(
      t * 0.07
    ) * 10

    camera.lookAt(
      0,
      0,
      0
    )
  }
}
