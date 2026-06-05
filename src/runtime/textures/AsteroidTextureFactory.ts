import * as THREE from 'three';

export function buildAsteroidTexture() {

  const canvas =
    document.createElement(
      'canvas'
    );

  canvas.width = 1024;
  canvas.height = 1024;

  const ctx =
    canvas.getContext('2d');

  if (!ctx) {
    throw new Error();
  }

  ctx.fillStyle =
    '#4a4037';

  ctx.fillRect(
    0,
    0,
    1024,
    1024
  );

  for (
    let i=0;
    i<40000;
    i++
  ) {

    const x =
      Math.random()*1024;

    const y =
      Math.random()*1024;

    const r =
      Math.random()*4;

    ctx.fillStyle =
      'rgba(0,0,0,.2)';

    ctx.beginPath();

    ctx.arc(
      x,
      y,
      r,
      0,
      Math.PI*2
    );

    ctx.fill();
  }

  return new THREE.CanvasTexture(
    canvas
  );
}
