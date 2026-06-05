export const BigBangUniverse = {
  id: 'universe.bigbang',

  shard: 'shard_8',

  children: [
    'timeline.main',
    'timeline.explosion',
    'timeline.aftermath'
  ]
};

export const ExplosionTimeline = {
  id: 'timeline.explosion',

  shard: 'shard_7',

  children: [
    'instance.explosion.video',
    'instance.asteroids',
    'instance.debris',
    'instance.dust',
    'instance.stars'
  ]
};
