import * as THREE from 'three';

import {
  EffectComposer
} from 'three/examples/jsm/postprocessing/EffectComposer';

import {
  RenderPass
} from 'three/examples/jsm/postprocessing/RenderPass';

import {
  UnrealBloomPass
} from 'three/examples/jsm/postprocessing/UnrealBloomPass';

export function createComposer(
  renderer:THREE.WebGLRenderer,
  scene:THREE.Scene,
  camera:THREE.Camera
) {

  renderer.toneMapping =
    THREE.ACESFilmicToneMapping;

  renderer.toneMappingExposure =
    1.8;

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
    new UnrealBloomPass(
      new THREE.Vector2(
        window.innerWidth,
        window.innerHeight
      ),
      2.5,
      0.8,
      0.1
    )
  );

  return composer;
}
