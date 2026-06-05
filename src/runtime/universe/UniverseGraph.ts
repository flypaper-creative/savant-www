export interface UniverseNode {
  id: string;
  shard: string;
  type: string;
  parent?: string;
}

export interface UniverseEdge {
  id: string;
  from: string;
  to: string;
  type: string;
}

export class UniverseGraph {
  nodes = new Map<string, UniverseNode>();
  edges = new Map<string, UniverseEdge>();

  addNode(node: UniverseNode) {
    this.nodes.set(node.id, node);
  }

  addEdge(edge: UniverseEdge) {
    this.edges.set(edge.id, edge);
  }

  getNode(id: string) {
    return this.nodes.get(id);
  }

  children(id: string) {
    const out:string[] = [];

    for (const edge of this.edges.values()) {
      if (
        edge.type === 'contains' &&
        edge.from === id
      ) {
        out.push(edge.to);
      }
    }

    return out;
  }
}
