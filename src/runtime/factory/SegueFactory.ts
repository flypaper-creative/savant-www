import {
  Segue
}
from '../graph/SegueGraph';

export class SegueFactory {

  create(
    id:string,
    from:string,
    to:string
  ):Segue {

    return {
      id,
      from,
      to,
      weight:1,
      tags:[]
    };
  }
}
