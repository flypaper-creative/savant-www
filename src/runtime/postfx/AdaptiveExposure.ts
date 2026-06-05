import * as THREE from "three"

export class AdaptiveExposure
{
  private renderer:
  THREE.WebGLRenderer

  constructor(
    renderer:
    THREE.WebGLRenderer
  )
  {
    this.renderer =
    renderer
  }

  update(
    t:number
  )
  {
    this.renderer.toneMappingExposure =
      1.8 +
      Math.sin(
        t * 0.35
      ) * 0.35
  }
}
