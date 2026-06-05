export interface Provenance {

  id:string;

  source:string;

  timestamp:string;

  derivedFrom:string[];

}

export class ProvenanceRegistry {

  private entries =
  new Map<string,Provenance>();

  register(
    entry:Provenance
  ){
    this.entries.set(
      entry.id,
      entry
    );
  }

  get(
    id:string
  ){
    return this.entries.get(id);
  }

}
