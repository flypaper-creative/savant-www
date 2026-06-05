import * as THREE from "three"

export class UniverseExpansion
{
  public group =
  new THREE.Group()

  update(
    t:number
  )
  {
    const scale =
      1 +
      t * 0.0005

    this.group.scale.setScalar(
      scale
    )
  }
}
