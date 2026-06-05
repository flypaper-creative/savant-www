export class SequenceInstance {

  constructor(
    public readonly id:string
  ) {}

  readonly shards =
    new Set<string>();

  attachShard(
    id:string
  ) {
    this.shards.add(id);
  }
}
