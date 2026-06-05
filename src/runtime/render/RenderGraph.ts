export class RenderGraph {

  private readonly nodes =
    new Map<
      string,
      unknown
    >();

  register(
    id:string,
    node:unknown
  ) {
    this.nodes.set(
      id,
      node
    );
  }

  get(
    id:string
  ) {
    return this.nodes.get(id);
  }
}
