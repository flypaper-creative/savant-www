import * as THREE from 'three';

import {
  ExplosionVideoInstance
}
from '../video/ExplosionVideoInstance';

import {
  buildOutpaintShell
}
from '../video/ExplosionOutpaintShell';

import {
  ExplosionOutpaintStack
}
from '../outpaint/ExplosionOutpaintStack';

import {
  buildNebulaField
}
from '../environment/CinematicNebulaField';

import {
  buildStarDust
}
from '../environment/CinematicStarDust';



import {
  CosmicShockwaveField
}
from '../shockwaves/CosmicShockwaveField';

import {
  buildPlasmaFilamentNetwork
}
from '../environment/PlasmaFilamentNetwork';

import {
  buildGodRayVolume
}
from '../environment/GodRayVolume';

import {
  buildCosmicBackground
}
from '../environment/CosmicBackgroundGradient';



import {
  buildRelativisticStreams
}
from '../particles/RelativisticParticleStreams';

import {
  buildStellarNurseryClouds
}
from '../environment/StellarNurseryClouds';

import {
  buildLensField
}
from '../lensing/GravitationalLensField';

export class BigBangCompositionRoot {

  scene;
  camera;
  renderer;

  constructor(
    canvas:HTMLCanvasElement
  ) {

    this.scene =
      new THREE.Scene();

    this.camera =
      new THREE.PerspectiveCamera(
        60,
        window.innerWidth /
        window.innerHeight,
        0.1,
        100000
      );

    this.camera.position.z =
      200;

    this.renderer =
      new THREE.WebGLRenderer({
        canvas,
        antialias:true
      });

    this.renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );
  }

  async initialize() {

    const explosion =
      new ExplosionVideoInstance();

    await explosion.start();

    this.scene.add(
      buildOutpaintShell(
        explosion.texture
      )
    );

    this.scene.add(
      new ExplosionOutpaintStack().root
    );

    this.scene.add(
      buildNebulaField()
    );

    this.scene.add(
      buildStarDust()
    );

    this.scene.add(
      buildCosmicBackground()
    );

    this.scene.add(
      buildGodRayVolume()
    );

    this.scene.add(
      buildPlasmaFilamentNetwork()
    );

    this.scene.add(
      new CosmicShockwaveField().root
    );


    this.scene.add(
      buildRelativisticStreams()
    );

    this.scene.add(
      buildStellarNurseryClouds()
    );

    this.scene.add(
      buildLensField()
    );

    this.animate();

  }

  animate = () => {

    requestAnimationFrame(
      this.animate
    );

    this.renderer.render(
      this.scene,
      this.camera
    );
  };
}
