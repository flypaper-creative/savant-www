import {
  RuntimeRoot
}
from '../root/RuntimeRoot';

export class TimelineRuntime {

  constructor(
    readonly runtime:
      RuntimeRoot
  ) {}

  initialize() {

    this.runtime.instances.register({
      id:'timeline.bigbang',
      type:'timeline',
      parent:'universe.main'
    });
  }
}
