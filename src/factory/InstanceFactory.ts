export class InstanceFactory {

  static create(

    type:string,
    id:string

  ){

    return {

      id,
      type,

      shard:
      'unassigned',

      children:[],

      state:{}

    };

  }

}
