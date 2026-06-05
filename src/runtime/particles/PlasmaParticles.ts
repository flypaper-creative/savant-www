import * as THREE from "three"

export class PlasmaParticles
{
  public points: THREE.Points

  private positions: Float32Array

  private velocities: Float32Array

  constructor()
  {
    const count = 100000

    this.positions =
    new Float32Array(
      count * 3
    )

    this.velocities =
    new Float32Array(
      count * 3
    )

    for (
      let i = 0;
      i < count;
      i++
    )
    {
      const dir =
      new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      ).normalize()

      this.positions[i * 3 + 0] =
      dir.x * 2

      this.positions[i * 3 + 1] =
      dir.y * 2

      this.positions[i * 3 + 2] =
      dir.z * 2

      this.velocities[i * 3 + 0] =
      dir.x *
      (
        0.1 +
        Math.random() * 0.4
      )

      this.velocities[i * 3 + 1] =
      dir.y *
      (
        0.1 +
        Math.random() * 0.4
      )

      this.velocities[i * 3 + 2] =
      dir.z *
      (
        0.1 +
        Math.random() * 0.4
      )
    }

    const geometry =
    new THREE.BufferGeometry()

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(
        this.positions,
        3
      )
    )

    const material =
    new THREE.PointsMaterial({
      color: 0xffbb66,
      size: 0.4,
      transparent: true,
      opacity: 0.7,
      depthWrite: false
    })

    this.points =
    new THREE.Points(
      geometry,
      material
    )
  }

  update()
  {
    const positions =
    this.points.geometry
      .attributes.position
      .array as Float32Array

    for (
      let i = 0;
      i < positions.length;
      i++
    )
    {
      positions[i] +=
      this.velocities[i]
    }

    this.points.geometry
      .attributes.position
      .needsUpdate = true
  }
}
