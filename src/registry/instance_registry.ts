export interface InstanceNode {
  id: string;
  type: string;
  shard: string;
  parent?: string;
  children: string[];
  segues: string[];
  lineage: string[];
  provenance: string[];
}
