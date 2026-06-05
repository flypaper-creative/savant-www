export interface AsteroidCluster {

  id:string;

  asteroidCount:number;

  debrisCount:number;

  dustCount:number;

  children:string[];

}

export const AsteroidClusters = [

  {
    id:'belt_alpha',
    asteroidCount:500,
    debrisCount:1500,
    dustCount:5000,
    children:[]
  },

  {
    id:'belt_beta',
    asteroidCount:1000,
    debrisCount:3000,
    dustCount:10000,
    children:[]
  },

  {
    id:'belt_gamma',
    asteroidCount:2000,
    debrisCount:5000,
    dustCount:20000,
    children:[]
  }

];
