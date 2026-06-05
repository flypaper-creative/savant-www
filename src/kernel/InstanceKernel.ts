export interface KernelInstance {

  id:string;

  type:string;

  shard:string;

  parent?:string;

  children:string[];

}

export class InstanceKernel {

  private instances =
  new Map<string,KernelInstance>();

  register(
    instance:KernelInstance
  ){
    this.instances.set(
      instance.id,
      instance
    );
  }

  resolve(
    id:string
  ){
    return this.instances.get(id);
  }

  descendants(
    id:string
  ){

    const out:string[] = [];

    const walk = (
      current:string
    ) => {

      const node =
      this.instances.get(current);

      if(!node) return;

      for(
        const child
        of node.children
      ){

        out.push(child);

        walk(child);

      }

    };

    walk(id);

    return out;

  }

}
