export interface AsteroidSegue {

  id:string;

  from:string;

  to:string;
}

export class AsteroidSegueRuntime {

  readonly segues =
    new Map<
      string,
      AsteroidSegue
    >();

  register(
    segue:AsteroidSegue
  ) {
    this.segues.set(
      segue.id,
      segue
    );
  }
}
