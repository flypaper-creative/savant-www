import * as THREE from "three"

export class LensBreathing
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
    this.camera.fov =
      60 +
      Math.sin(
        t * 0.15
      ) * 2

    this.camera.updateProjectionMatrix()
  }
}
