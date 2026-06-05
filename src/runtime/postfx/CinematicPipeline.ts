import * as THREE from 'three';

import {
  EffectComposer,
  EffectPass,
  RenderPass,
  BloomEffect,
  ChromaticAberrationEffect,
  VignetteEffect,
  NoiseEffect,
  ToneMappingEffect
}
from 'postprocessing';

export function createPipeline(
  renderer:THREE.WebGLRenderer,
  scene:THREE.Scene,
  camera:THREE.Camera
) {

  const composer =
    new EffectComposer(
      renderer
    );

  composer.addPass(
    new RenderPass(
      scene,
      camera
    )
  );

  composer.addPass(
    new EffectPass(
      camera,

      new BloomEffect({
        intensity:2.5,
        luminanceThreshold:0.08
      }),

      new ChromaticAberrationEffect(),

      new VignetteEffect(),

      new NoiseEffect(),

      new ToneMappingEffect()
    )
  );

  return composer;
}
