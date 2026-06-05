import {
  RuntimeModule
}
from './RuntimeModule';

export class RuntimeRegistry {

  readonly modules:
    RuntimeModule[] = [];

  add(
    module:RuntimeModule
  ) {

    this.modules.push(
      module
    );

  }

}
