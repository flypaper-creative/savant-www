export class SegueInstance {

  readonly id:string;

  constructor(
    public readonly from:string,
    public readonly to:string
  ) {
    this.id =
      `${from}->${to}`;
  }
}
