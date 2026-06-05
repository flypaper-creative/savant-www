import * as THREE from "three"

export class TemperatureEvolution
{
  private scene:
  THREE.Scene

  constructor(
    scene:
    THREE.Scene
  )
  {
    this.scene =
    scene
  }

  update(
    t:number
  )
  {
    const phase =
    (
      Math.sin(
        t * 0.03
      ) + 1
    ) * 0.5

    const color =
    new THREE.Color()

    color.lerpColors(
      new THREE.Color(
        0x66aaff
      ),
      new THREE.Color(
        0xffaa44
      ),
      phase
    )

    this.scene.fog?.color.copy(
      color
    )
  }
}
