export class CompositionRegistry {

  private readonly registry =
    new Map<
      string,
      unknown
    >();

  register(
    id:string,
    value:unknown
  ) {
    this.registry.set(
      id,
      value
    );
  }

  get(
    id:string
  ) {
    return this.registry.get(
      id
    );
  }
}
