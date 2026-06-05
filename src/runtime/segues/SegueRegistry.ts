import { SegueEdge } from '../kernel/types';

export class SegueRegistry {
  private edges = new Map<string, SegueEdge>();

  register(edge: SegueEdge) {
    this.edges.set(edge.id, edge);
  }

  all() {
    return [...this.edges.values()];
  }
}
