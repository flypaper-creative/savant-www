export class FractalShardNode {

  constructor(
    public readonly id:string,
    public readonly type:string
  ) {}

  readonly children =
    new Map<
      string,
      FractalShardNode
    >();

  attach(
    node:FractalShardNode
  ) {
    this.children.set(
      node.id,
      node
    );
  }

  descendants() {

    const result =
      [];

    for (
      const child
      of
      this.children.values()
    ) {

      result.push(
        child
      );

      result.push(
        ...child.descendants()
      );
    }

    return result;
  }
}
