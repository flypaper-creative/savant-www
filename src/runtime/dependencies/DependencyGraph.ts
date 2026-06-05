export class DependencyGraph {

  private readonly graph =
    new Map<
      string,
      Set<string>
    >();

  add(
    node:string,
    dependency:string
  ) {
    if (!this.graph.has(node)) {
      this.graph.set(
        node,
        new Set()
      );
    }

    this.graph
      .get(node)!
      .add(
        dependency
      );
  }

  dependenciesOf(
    node:string
  ) {
    return [
      ...(this.graph.get(node) || [])
    ];
  }
}
