export interface RuntimeInstance {

  id:string;

  shards:string[];

}

export class InstanceRuntime {

  private instances =
    new Map<string,RuntimeInstance>();

  register(
    instance:RuntimeInstance
  ) {
    this.instances.set(
      instance.id,
      instance
    );
  }

}
