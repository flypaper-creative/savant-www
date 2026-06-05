import * as THREE from "three"

export class CinematicDrift
{
  private camera:
  THREE.PerspectiveCamera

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
    this.camera.position.x =
    Math.sin(
      t * 0.05
    ) * 25

    this.camera.position.y =
    Math.cos(
      t * 0.04
    ) * 12

    this.camera.rotation.z =
    Math.sin(
      t * 0.03
    ) * 0.02
  }
}
