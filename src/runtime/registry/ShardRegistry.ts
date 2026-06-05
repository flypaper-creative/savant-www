import { ShardInstance }
from '../shard/ShardInstance';

export class ShardRegistry {

  private readonly shards =
    new Map<
      string,
      ShardInstance
    >();

  register(
    shard:ShardInstance
  ) {
    this.shards.set(
      shard.id,
      shard
    );
  }

  get(
    id:string
  ) {
    return this.shards.get(id);
  }

  all() {
    return [
      ...this.shards.values()
    ];
  }
}
