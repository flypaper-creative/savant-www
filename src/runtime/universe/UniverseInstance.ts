export class UniverseInstance {

  readonly id =
    'universe.main';

  readonly timelines =
    new Set<string>();

  attachTimeline(
    id:string
  ) {
    this.timelines.add(id);
  }
}
