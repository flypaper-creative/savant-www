export interface AsteroidInstance {

  id: string;

  position: {
    x:number;
    y:number;
    z:number;
  };

  rotation: {
    x:number;
    y:number;
    z:number;
  };

  scale:number;
}

export class AsteroidRegistry {

  private asteroids =
    new Map<string,AsteroidInstance>();

  register(
    asteroid: AsteroidInstance
  ) {
    this.asteroids.set(
      asteroid.id,
      asteroid
    );
  }

  all() {
    return [
      ...this.asteroids.values()
    ];
  }
}
