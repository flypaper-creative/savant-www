import { buildAsteroidField }
from '../instances/InstancedAsteroidField';

import { buildDustField }
from '../instances/DustField';

import { buildStarfield }
from '../instances/Starfield';

export function loadUniverse(
  scene:any
) {

  const stars =
    buildStarfield(
      25000
    );

  const dust =
    buildDustField(
      12000
    );

  const asteroids =
    buildAsteroidField(
      3000
    );

  scene.add(stars);
  scene.add(dust);
  scene.add(asteroids);

  return {
    stars,
    dust,
    asteroids
  };
}
