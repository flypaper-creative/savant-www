export interface InstanceSchema {

  id: string;

  shard: string;

  type: string;

  parent?: string;

  children: string[];

  segues: string[];

  lineage: string[];

  provenance: string[];

  dependencies: string[];

}
