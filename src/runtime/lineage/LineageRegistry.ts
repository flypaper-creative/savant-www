export interface LineageEdge {

  parent:string;

  child:string;

}

export class LineageRegistry {

  private readonly edges:
    LineageEdge[] = [];

  add(
    parent:string,
    child:string
  ) {
    this.edges.push({
      parent,
      child
    });
  }

  all() {
    return this.edges;
  }
}
