import {
  RuntimeRoot
}
from '../root/RuntimeRoot';

export class UniverseRuntime {

  constructor(
    readonly runtime:
      RuntimeRoot
  ) {}

  initialize() {

    this.runtime.instances.register({
      id:'universe.main',
      type:'universe'
    });
  }
}
