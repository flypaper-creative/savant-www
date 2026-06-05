AUTHORITATIVE SOURCE ORDER

1 AsteroidBelt.ts

2 AsteroidBelt.js

3 Existing ThreeScene asteroid implementation

TARGET

Combine:

- procedural asteroid generation
- photoreal asteroid textures
- instancing
- debris
- dust
- depth layers
- recursive field spawning

Architecture:

Universe
 -> Asteroid Field Instance
   -> Asteroid Cluster Instance
     -> Asteroid Instance
       -> Surface Shards

