import {
  RuntimeRoot
}
from '../root/RuntimeRoot';

import {
  UniverseRuntime
}
from '../universe/UniverseRuntime';

import {
  TimelineRuntime
}
from '../timeline/TimelineRuntime';

import {
  SequenceRuntime
}
from '../sequence/SequenceRuntime';

export class MasterCompositionRoot {

  readonly runtime =
    new RuntimeRoot();

  initialize() {

    new UniverseRuntime(
      this.runtime
    ).initialize();

    new TimelineRuntime(
      this.runtime
    ).initialize();

    new SequenceRuntime(
      this.runtime
    ).initialize();
  }
}
