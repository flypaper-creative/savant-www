export interface ProjectionNode {

  id:string;

  type:string;

  source:string;
}

export class ProjectionGraph {

  private readonly nodes =
    new Map<
      string,
      ProjectionNode
    >();

  register(
    node:ProjectionNode
  ) {
    this.nodes.set(
      node.id,
      node
    );
  }

  all() {
    return [
      ...this.nodes.values()
    ];
  }
}
