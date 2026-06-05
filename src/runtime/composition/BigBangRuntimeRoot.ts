import { RuntimeRoot }
from './RuntimeRoot';

import { RenderGraph }
from '../render/RenderGraph';

import { AsteroidFieldInstance }
from '../asteroids/AsteroidFieldInstance';

import { ExplosionInstance }
from '../explosion/ExplosionInstance';

export class BigBangRuntimeRoot {

  readonly runtime =
    new RuntimeRoot();

  readonly renderGraph =
    new RenderGraph();

  readonly asteroidField =
    new AsteroidFieldInstance();

  readonly explosion =
    new ExplosionInstance();

  initialize() {

    this.renderGraph.register(
      'asteroids',
      this.asteroidField
    );

    this.renderGraph.register(
      'explosion',
      this.explosion
    );
  }
}
