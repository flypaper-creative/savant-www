/**
 * Asteroid Belt Component
 * 
 * A complete, standalone asteroid field system with:
 * - 120 procedurally-generated asteroids with varied shapes and sizes
 * - Photorealistic textures with craters and metallic ore deposits
 * - Continuous left-to-right movement with varied speeds
 * - Full collision detection with elastic collision physics
 * - Parallax depth effect
 * - Easy integration into any Three.js scene
 * 
 * Usage:
 * const asteroidBelt = new AsteroidBelt(scene);
 * 
 * In your animation loop:
 * asteroidBelt.update();
 */

import * as THREE from 'three';

interface Asteroid {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  angularVelocity: THREE.Vector3;
  radius: number;
  parallaxDepth: number;
}

export class AsteroidBelt {
  private scene: THREE.Scene;
  private asteroidGroup: THREE.Group;
  private asteroids: Asteroid[] = [];
  private readonly asteroidCount = 120;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.asteroidGroup = new THREE.Group();
    this.scene.add(this.asteroidGroup);
    this.initialize();
  }

  private initialize(): void {
    for (let i = 0; i < this.asteroidCount; i++) {
      this.createAsteroid();
    }
  }

  private createAsteroid(): void {
    // Create varied asteroid geometry
    const geometry = this.createAsteroidGeometry();
    
    // Create photorealistic texture
    const texture = this.createAsteroidTexture();
    
    const material = new THREE.MeshStandardMaterial({
      map: texture,
      metalness: 0.4 + Math.random() * 0.3,
      roughness: 0.7 + Math.random() * 0.2,
      emissive: new THREE.Color(0x0a0a0a),
      emissiveIntensity: 0.1,
    });

    const asteroid = new THREE.Mesh(geometry, material);
    const scale = 3 + Math.random() * 12;
    asteroid.scale.set(scale, scale, scale);

    // Position in belt with parallax depth
    const parallaxDepth = Math.random();
    const startX = -2000 - Math.random() * 500;
    const y = (Math.random() - 0.5) * 400;
    const z = -400 + parallaxDepth * 300;

    asteroid.position.set(startX, y, z);
    asteroid.castShadow = true;
    asteroid.receiveShadow = true;

    // Varied velocities and rotations
    const speed = 2 + Math.random() * 4;
    const velocity = new THREE.Vector3(
      speed,
      (Math.random() - 0.5) * 0.3,
      (Math.random() - 0.5) * 0.3
    );

    const angularVelocity = new THREE.Vector3(
      (Math.random() - 0.5) * 0.04,
      (Math.random() - 0.5) * 0.04,
      (Math.random() - 0.5) * 0.04
    );

    const radius = scale / 2;

    this.asteroidGroup.add(asteroid);
    this.asteroids.push({
      mesh: asteroid,
      velocity,
      angularVelocity,
      radius,
      parallaxDepth,
    });
  }

  private createAsteroidGeometry(): THREE.BufferGeometry {
    const types = [
      () => new THREE.IcosahedronGeometry(1, 3),
      () => new THREE.OctahedronGeometry(1, 2),
      () => new THREE.TetrahedronGeometry(1, 2),
      () => new THREE.BoxGeometry(1.2, 0.8, 0.6, 2, 2, 2),
    ];
    return types[Math.floor(Math.random() * types.length)]();
  }

  private createAsteroidTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;

    // Base rocky color
    const baseColor = 60 + Math.floor(Math.random() * 40);
    ctx.fillStyle = `rgb(${baseColor}, ${baseColor - 10}, ${baseColor - 20})`;
    ctx.fillRect(0, 0, 512, 512);

    // Add detailed craters and surface variation
    for (let i = 0; i < 40; i++) {
      const cx = Math.random() * 512;
      const cy = Math.random() * 512;
      const r = Math.random() * 80 + 20;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, `rgba(0, 0, 0, 0.6)`);
      grad.addColorStop(0.5, `rgba(0, 0, 0, 0.2)`);
      grad.addColorStop(1, `rgba(0, 0, 0, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Add metallic ore deposits
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const w = Math.random() * 60 + 20;
      const h = Math.random() * 40 + 10;
      ctx.fillStyle = `rgba(200, 180, 150, ${Math.random() * 0.4 + 0.2})`;
      ctx.fillRect(x, y, w, h);
    }

    return new THREE.CanvasTexture(canvas);
  }

  /**
   * Update asteroid positions, rotations, and collisions
   * Call this in your animation loop
   */
  public update(): void {
    // Update positions and rotations
    this.asteroids.forEach((asteroid) => {
      asteroid.mesh.position.add(asteroid.velocity);
      asteroid.mesh.rotation.x += asteroid.angularVelocity.x;
      asteroid.mesh.rotation.y += asteroid.angularVelocity.y;
      asteroid.mesh.rotation.z += asteroid.angularVelocity.z;

      // Reset asteroid if it goes off screen
      if (asteroid.mesh.position.x > 2500) {
        asteroid.mesh.position.x = -2500;
        asteroid.mesh.position.y = (Math.random() - 0.5) * 400;
      }
    });

    // Collision detection
    this.checkCollisions();
  }

  private checkCollisions(): void {
    for (let i = 0; i < this.asteroids.length; i++) {
      for (let j = i + 1; j < this.asteroids.length; j++) {
        const a = this.asteroids[i];
        const b = this.asteroids[j];
        const dx = b.mesh.position.x - a.mesh.position.x;
        const dy = b.mesh.position.y - a.mesh.position.y;
        const dz = b.mesh.position.z - a.mesh.position.z;
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
        const minDistance = a.radius + b.radius;

        if (distance < minDistance) {
          // Collision detected - elastic collision
          const nx = dx / distance;
          const ny = dy / distance;
          const nz = dz / distance;

          // Relative velocity
          const dvx = b.velocity.x - a.velocity.x;
          const dvy = b.velocity.y - a.velocity.y;
          const dvz = b.velocity.z - a.velocity.z;

          const dotProduct = dvx * nx + dvy * ny + dvz * nz;

          if (dotProduct > 0) {
            a.velocity.x -= dotProduct * nx * 0.5;
            a.velocity.y -= dotProduct * ny * 0.5;
            a.velocity.z -= dotProduct * nz * 0.5;

            b.velocity.x += dotProduct * nx * 0.5;
            b.velocity.y += dotProduct * ny * 0.5;
            b.velocity.z += dotProduct * nz * 0.5;

            // Separate asteroids
            const overlap = (minDistance - distance) / 2;
            a.mesh.position.x -= overlap * nx;
            a.mesh.position.y -= overlap * ny;
            a.mesh.position.z -= overlap * nz;

            b.mesh.position.x += overlap * nx;
            b.mesh.position.y += overlap * ny;
            b.mesh.position.z += overlap * nz;
          }
        }
      }
    }
  }

  /**
   * Get the asteroid group (for adding to scene or manipulating)
   */
  public getGroup(): THREE.Group {
    return this.asteroidGroup;
  }

  /**
   * Get all asteroids
   */
  public getAsteroids(): Asteroid[] {
    return this.asteroids;
  }

  /**
   * Dispose of all resources
   */
  public dispose(): void {
    this.asteroids.forEach((asteroid) => {
      asteroid.mesh.geometry.dispose();
      if (asteroid.mesh.material instanceof THREE.Material) {
        asteroid.mesh.material.dispose();
      }
    });
    this.asteroidGroup.clear();
  }
}

/**
 * Example usage in a Three.js scene:
 * 
 * import { AsteroidBelt } from './AsteroidBelt';
 * 
 * const scene = new THREE.Scene();
 * const asteroidBelt = new AsteroidBelt(scene);
 * 
 * function animate() {
 *   requestAnimationFrame(animate);
 *   asteroidBelt.update();
 *   renderer.render(scene, camera);
 * }
 * 
 * animate();
 */
