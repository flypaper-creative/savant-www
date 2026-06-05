export interface InstanceNode {

  id:string;

  shard:string;

  type:string;

  parent?:string;

  children:string[];

  segues:string[];

}

export class InstanceRegistry {

  private nodes =
  new Map<string, InstanceNode>();

  register(
    node:InstanceNode
  ){
    this.nodes.set(
      node.id,
      node
    );
  }

  get(id:string){
    return this.nodes.get(id);
  }

  all(){
    return [
      ...this.nodes.values()
    ];
  }

}
