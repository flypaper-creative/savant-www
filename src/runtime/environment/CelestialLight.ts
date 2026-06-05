import * as THREE from "three"

export class CelestialLight
{
  public light:
  THREE.DirectionalLight

  constructor(
    scene:
    THREE.Scene
  )
  {
    this.light =
    new THREE.DirectionalLight(
      0xfff3dd,
      8
    )

    this.light.position.set(
      500,
      300,
      200
    )

    scene.add(
      this.light
    )
  }

  update(
    t:number
  )
  {
    this.light.position.x =
    Math.sin(
      t * 0.05
    ) * 800

    this.light.position.z =
    Math.cos(
      t * 0.04
    ) * 800
  }
}
