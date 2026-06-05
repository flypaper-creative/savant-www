import {
InstanceRegistry
}
from '../registry/InstanceRegistry';

import {
SegueRegistry
}
from '../registry/SegueRegistry';

export class Universe {

  instances =
  new InstanceRegistry();

  segues =
  new SegueRegistry();

}
