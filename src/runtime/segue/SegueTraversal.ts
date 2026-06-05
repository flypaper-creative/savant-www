import { SegueGraph }
from './SegueGraph';

export class SegueTraversal {

  constructor(
    private readonly graph:SegueGraph
  ) {}

  next(
    node:string
  ) {
    return this.graph.outgoing(
      node
    );
  }
}
