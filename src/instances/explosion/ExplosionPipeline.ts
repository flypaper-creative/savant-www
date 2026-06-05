export const ExplosionPipeline = {

  sourceVideo:
  '/assets/video/explosion.mp4',

  stages:[

    'decode',
    'frame_extract',
    'outpaint',
    'particle_overlay',
    'shockwave_overlay',
    'nebula_overlay',
    'encode'

  ]

};
