export interface Segue {

  id:string;

  from:string;

  to:string;

  weight:number;

  tags:string[];
}

export class SegueGraph {

  private readonly segues =
    new Map<
      string,
      Segue
    >();

  register(
    segue:Segue
  ) {
    this.segues.set(
      segue.id,
      segue
    );
  }

  getOutgoing(
    node:string
  ) {
    return [...this.segues.values()]
      .filter(
        s => s.from === node
      );
  }

  getIncoming(
    node:string
  ) {
    return [...this.segues.values()]
      .filter(
        s => s.to === node
      );
  }
}
