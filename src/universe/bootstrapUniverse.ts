import {
UniverseRuntime
}
from '../runtime/UniverseRuntime';

export function
bootstrapUniverse(){

  const universe =
  new UniverseRuntime();

  universe.shards.set(
    'universe',
    {
      id:'universe',
      level:'shard_8_universe',
      type:'universe',
      children:[]
    }
  );

  return universe;

}
