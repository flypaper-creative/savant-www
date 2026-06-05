import {
  RuntimeRoot
}
from '../root/RuntimeRoot';

export class SequenceRuntime {

  constructor(
    readonly runtime:
      RuntimeRoot
  ) {}

  initialize() {

    this.runtime.instances.register({
      id:'sequence.creation',
      type:'sequence',
      parent:'timeline.bigbang'
    });
  }
}
