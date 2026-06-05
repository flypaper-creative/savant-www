export interface ProvenanceRecord {

  id:string;

  source:string;

  created:number;

  lineage:string[];

  dependencies:string[];
}

export class ProvenanceRegistry {

  private readonly records =
    new Map<
      string,
      ProvenanceRecord
    >();

  register(
    record:ProvenanceRecord
  ) {
    this.records.set(
      record.id,
      record
    );
  }

  get(
    id:string
  ) {
    return this.records.get(id);
  }
}
