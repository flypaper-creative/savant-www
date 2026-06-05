export interface Shard {

  id:string;

  level:string;

  type:string;

  parent?:string;

  children:string[];

}

export interface Instance {

  id:string;

  type:string;

  shard:string;

  state:Record<string,unknown>;

}

export interface Segue {

  id:string;

  from:string;

  to:string;

  kind:string;

}

