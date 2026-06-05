export interface RuntimeInstance {

  id:string;

  type:string;

  parent?:string;

  shard?:string;

  metadata?:
    Record<
      string,
      unknown
    >;
}

export class InstanceRegistry {

  private readonly instances =
    new Map<
      string,
      RuntimeInstance
    >();

  register(
    instance:RuntimeInstance
  ) {
    this.instances.set(
      instance.id,
      instance
    );
  }

  get(
    id:string
  ) {
    return this.instances.get(
      id
    );
  }

  all() {
    return [
      ...this.instances.values()
    ];
  }
}
