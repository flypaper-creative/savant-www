import {
  RuntimeInstance
}
from '../registry/InstanceRegistry';

export class InstanceFactory {

  create(
    id:string,
    type:string,
    parent?:string
  ):RuntimeInstance {

    return {
      id,
      type,
      parent,
      metadata:{}
    };
  }
}
