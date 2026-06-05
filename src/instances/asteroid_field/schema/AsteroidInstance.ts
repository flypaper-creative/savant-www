export interface AsteroidInstance {

  id:string;

  cluster:string;

  geometryShard:string;

  materialShard:string;

  textureShard:string;

  motionShard:string;

  scale:number;

  position:[
    number,
    number,
    number
  ];

  rotation:[
    number,
    number,
    number
  ];

}
