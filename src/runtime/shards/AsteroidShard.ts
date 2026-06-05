import * as THREE from 'three';

export interface AsteroidShard {

  id: string;

  shard: string;

  parent?: string;

  children: string[];

  mesh?: THREE.InstancedMesh;

  metadata: Record<string,unknown>;
}

export class AsteroidShardRegistry {

  private shards =
    new Map<string,AsteroidShard>();

  register(
    shard: AsteroidShard
  ) {
    this.shards.set(
      shard.id,
      shard
    );
  }

  get(
    id:string
  ) {
    return this.shards.get(id);
  }

  all() {
    return [...this.shards.values()];
  }

  descendants(
    root:string
  ) {

    const result:string[] = [];

    const walk = (
      id:string
    ) => {

      const node =
        this.shards.get(id);

      if (!node) {
        return;
      }

      for (
        const child
        of node.children
      ) {

        result.push(child);

        walk(child);
      }
    };

    walk(root);

    return result;
  }
}

export const asteroidRegistry =
  new AsteroidShardRegistry();
