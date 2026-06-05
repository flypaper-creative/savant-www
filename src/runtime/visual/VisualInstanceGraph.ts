export interface VisualInstance {

  id:string;

  shard:string;

  lineage:string[];

  dependencies:string[];
}

export class VisualInstanceGraph {

  private readonly graph =
    new Map<
      string,
      VisualInstance
    >();

  register(
    instance:VisualInstance
  ) {
    this.graph.set(
      instance.id,
      instance
    );
  }

  all() {
    return [
      ...this.graph.values()
    ];
  }
}
