export interface RuntimeSegue {

  id:string;

  from:string;

  to:string;

}

export class SegueRuntime {

  private segues =
    new Map<string,RuntimeSegue>();

  register(
    segue:RuntimeSegue
  ) {
    this.segues.set(
      segue.id,
      segue
    );
  }

}
