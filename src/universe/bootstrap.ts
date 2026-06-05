import { InstanceAsteroids }
from '../instances/asteroids/InstanceAsteroids';

import { InstanceDust }
from '../instances/dust/InstanceDust';

import { InstanceStarfield }
from '../instances/starfield/InstanceStarfield';

import { InstanceExplosion }
from '../instances/explosion/InstanceExplosion';

export class UniverseBootstrap {

  initialize() {

    new InstanceAsteroids();

    new InstanceDust();

    new InstanceStarfield();

    new InstanceExplosion();

  }

}
