import * as THREE from "three"

export class CinematicOrbit
{
  private camera

  constructor(
    camera:
    THREE.PerspectiveCamera
  )
  {
    this.camera =
    camera
  }

  update(
    t:number
  )
  {
    const r =
    90

    this.camera.position.x =
    Math.cos(
      t * 0.03
    ) * r

    this.camera.position.z =
    Math.sin(
      t * 0.03
    ) * r

    this.camera.lookAt(
      0,
      0,
      0
    )
  }
}
