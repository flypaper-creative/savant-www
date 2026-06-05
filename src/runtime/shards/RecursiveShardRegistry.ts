export interface RecursiveShard {

  id:string;

  type:string;

  parent?:string;

  children:string[];
}

export class RecursiveShardRegistry {

  private readonly shards =
    new Map<
      string,
      RecursiveShard
    >();

  register(
    shard:RecursiveShard
  ) {
    this.shards.set(
      shard.id,
      shard
    );
  }

  all() {
    return [
      ...this.shards.values()
    ];
  }
}
