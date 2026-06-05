export interface InstanceNode {
  id: string;
  shard: string;
  type: string;
  parent?: string;
  children: string[];
  segues: string[];
  metadata: Record<string, unknown>;
}

export interface SegueEdge {
  id: string;
  from: string;
  to: string;
  type: string;
  metadata: Record<string, unknown>;
}
