import * as THREE from "three"

import {
  EffectComposer
} from "postprocessing"

import {
  RenderPass
} from "postprocessing"

import {
  EffectPass
} from "postprocessing"

import {
  BloomEffect
} from "postprocessing"

import {
  VignetteEffect
} from "postprocessing"

import {
  ChromaticAberrationEffect
} from "postprocessing"

export function createComposer(
  renderer:THREE.WebGLRenderer,
  scene:THREE.Scene,
  camera:THREE.Camera
)
{
  const composer =
  new EffectComposer(
    renderer
  )

  composer.addPass(
    new RenderPass(
      scene,
      camera
    )
  )

  const bloom =
  new BloomEffect({
    intensity:2.5,
    mipmapBlur:true
  })

  const vignette =
  new VignetteEffect()

  const chromatic =
  new ChromaticAberrationEffect()

  composer.addPass(
    new EffectPass(
      camera,
      bloom,
      vignette,
      chromatic
    )
  )

  return composer
}
