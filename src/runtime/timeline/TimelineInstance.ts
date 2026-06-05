export class TimelineInstance {

  constructor(
    public readonly id:string
  ) {}

  readonly sequences =
    new Set<string>();

  attachSequence(
    id:string
  ) {
    this.sequences.add(id);
  }
}
