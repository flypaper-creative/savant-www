import * as THREE from "three"

export class DustSheetField
{
  public group =
  new THREE.Group()

  constructor()
  {
    for(
      let i=0;
      i<40;
      i++
    )
    {
      const mesh =
      new THREE.Mesh(
        new THREE.PlaneGeometry(
          1200,
          1200
        ),
        new THREE.MeshBasicMaterial({
          color:0x443322,
          transparent:true,
          opacity:0.015,
          depthWrite:false
        })
      )

      mesh.position.set(
        (Math.random()-0.5)*3000,
        (Math.random()-0.5)*3000,
        (Math.random()-0.5)*3000
      )

      mesh.rotation.set(
        Math.random()*Math.PI,
        Math.random()*Math.PI,
        Math.random()*Math.PI
      )

      this.group.add(
        mesh
      )
    }
  }

  update(
    t:number
  )
  {
    this.group.rotation.y =
    t * 0.001
  }
}
