import * as THREE from "three"

export class CosmicSun
{
  public light

  constructor()
  {
    this.light =
    new THREE.DirectionalLight(
      0xaad4ff,
      30
    )

    this.light.position.set(
      300,
      200,
      100
    )

    this.light.castShadow =
    false
  }

  update(
    t:number
  )
  {
    this.light.position.x =
      Math.cos(
        t * 0.03
      ) *
      300

    this.light.position.z =
      Math.sin(
        t * 0.03
      ) *
      300
  }
}
