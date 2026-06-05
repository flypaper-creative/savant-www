import * as THREE from 'three';

export class ExplosionVideoInstance {

  readonly video:HTMLVideoElement;

  readonly texture:THREE.VideoTexture;

  constructor() {

    this.video =
      document.createElement(
        'video'
      );

    this.video.src =
      '/assets/video/explosion.mp4';

    this.video.loop = true;
    this.video.muted = true;
    this.video.playsInline = true;

    this.texture =
      new THREE.VideoTexture(
        this.video
      );

    this.texture.needsUpdate =
      true;
  }

  async start() {

    await this.video.play();

  }

}
