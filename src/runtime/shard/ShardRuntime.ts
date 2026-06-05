export interface RuntimeShard {

  id:string;

  parent?:string;

  children:string[];

}

export class ShardRuntime {

  private shards =
    new Map<string,RuntimeShard>();

  register(
    shard:RuntimeShard
  ) {
    this.shards.set(
      shard.id,
      shard
    );
  }

}
