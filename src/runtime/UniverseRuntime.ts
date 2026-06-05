import {
Instance
}
from './types';

import {
Segue
}
from './types';

import {
Shard
}
from './types';

export class UniverseRuntime {

  readonly shards =
  new Map<string,Shard>();

  readonly instances =
  new Map<string,Instance>();

  readonly segues =
  new Map<string,Segue>();

}
