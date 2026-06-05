import {
  InstanceRegistry
}
from '../registry/InstanceRegistry';

import {
  SegueGraph
}
from '../graph/SegueGraph';

import {
  LineageRegistry
}
from '../lineage/LineageRegistry';

export class RuntimeRoot {

  readonly instances =
    new InstanceRegistry();

  readonly segues =
    new SegueGraph();

  readonly lineage =
    new LineageRegistry();
}
