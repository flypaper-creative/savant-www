export interface Segue {

  id:string;

  from:string;

  to:string;

  type:string;

}

export class SegueRegistry {

  private segues =
  new Map<string,Segue>();

  register(
    segue:Segue
  ){
    this.segues.set(
      segue.id,
      segue
    );
  }

}
