import * as THREE from "three"

export class DeepUniverseFog
{
  constructor(
    scene:
    THREE.Scene
  )
  {
    scene.fog =
    new THREE.FogExp2(
      0x040608,
      0.00012
    )
  }

  update()
  {
  }
}
