export class ShardInstance {

  constructor(
    public readonly id:string,
    public readonly type:string,
    public readonly payload:unknown
  ) {}

  lineage:string[] = [];

  dependencies:string[] = [];

  relationships:string[] = [];
}
