export interface ProvenanceRecord {

  id:string;

  source:string;

  createdAt:string;

  lineage:string[];

  dependencies:string[];

  relationships:string[];
}
