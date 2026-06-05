
  // Keep refs for rendering accesses
  const phaseRef = useRef(phase);
  const opticModeRef = useRef(opticMode);
  const filterEffectRef = useRef(filterEffect);
  const telemetryRef = useRef(telemetry);
  const colorRef = useRef(pilotConfig.hudColor);
  const spotlightActiveRef = useRef(spotlightActive);
  const spotlightIntensityRef = useRef(spotlightIntensity);
  const spotlightColorRef = useRef(spotlightColor);
  const spotlightAngleRef = useRef(spotlightAngle);

  useEffect(() => { phaseRef.current = phase; }, [phase]);
  useEffect(() => { opticModeRef.current = opticMode; }, [opticMode]);
  useEffect(() => { filterEffectRef.current = filterEffect; }, [filterEffect]);
  useEffect(() => { telemetryRef.current = telemetry; }, [telemetry]);
  useEffect(() => { colorRef.current = pilotConfig.hudColor; }, [pilotConfig.hudColor]);
  useEffect(() => { spotlightActiveRef.current = spotlightActive; }, [spotlightActive]);
  useEffect(() => { spotlightIntensityRef.current = spotlightIntensity; }, [spotlightIntensity]);
  useEffect(() => { spotlightColorRef.current = spotlightColor; }, [spotlightColor]);
  useEffect(() => { spotlightAngleRef.current = spotlightAngle; }, [spotlightAngle]);

  // Three.js Core Objects
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  
  // Dynamic 3D assets list
  const logoModelRef = useRef<THREE.Group | null>(null);
  const asteroidsRef = useRef<THREE.Mesh[]>([]);
  const debrisFieldRef = useRef<{ mesh: THREE.Mesh; vel: THREE.Vector3; rotVel: THREE.Vector3; age: number }[]>([]);
  const starsRef = useRef<THREE.Points | null>(null);
  const warpLinesRef = useRef<THREE.LineSegments | null>(null);
  const gateMeshRef = useRef<THREE.Group | null>(null);
  const coreMeshRef = useRef<THREE.Group | null>(null);
  const logoWidthRef = useRef<number>(5.0); // Perfect container for dynamic padding math
  const logoScaleRef = useRef<number>(0.001);
  const logoHeatRef = useRef<number>(1.0);
  const logoZRef = useRef<number>(-200);
  const logoSpinSpeedRef = useRef<number>(-0.25);
  
  // Video and texture references for the photorealistic cosmic explosion (mimicking 3D to save RAM)
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoTextureRef = useRef<THREE.VideoTexture | null>(null);
  const explosionSparksRef = useRef<THREE.Points | null>(null);
  
  // Lights
  const explosionLightRef = useRef<THREE.PointLight | null>(null);
  const shipSpotlightRef = useRef<THREE.SpotLight | null>(null);
  const spotlightConeRef = useRef<THREE.Mesh | null>(null);
  const gridHelperRef = useRef<THREE.GridHelper | null>(null);

  // GSAP Timeline Tracker for the 16-second cinematic intro
  const cinematicTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const [skipTimerVisible, setSkipTimerVisible] = useState(false);
  const [cinematicRemaining, setCinematicRemaining] = useState(16);

  // Pilot steering vectors tracking
  const shipVelocityRef = useRef(new THREE.Vector3(0, 0, 0));
  const keysPressedRef = useRef<{ [key: string]: boolean }>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyS', 'KeyA', 'KeyD'].includes(e.code)) {
        e.preventDefault();
      }
      keysPressedRef.current[e.code] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressedRef.current[e.code] = false;
    };
    const handleThrustOverride = (e: Event) => {
      const customEvent = e as CustomEvent;
      const { dirX, dirY } = customEvent.detail;
      if (dirX !== undefined) shipVelocityRef.current.x += dirX * 1.5;
      if (dirY !== undefined) shipVelocityRef.current.y += dirY * 1.5;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('ship-thrust-override', handleThrustOverride);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('ship-thrust-override', handleThrustOverride);
    };
  }, []);

  // Initialize Scene
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    let isMounted = true;

    // Measure dimensions safely with safe fallbacks to avoid 0-divided Infinity or NaN aspect ratios
    const width = containerRef.current.clientWidth || window.innerWidth || 1024;
    const height = containerRef.current.clientHeight || window.innerHeight || 768;
    const aspect = height > 0 ? (width / height) : 1;

    // Set up renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;

// --------------------------------

              
              // Only trigger dramatic effects & logs if cooldown has expired (prevent infinite re-trigger rendering)
              if ((uA.hasCollidedCooldown || 0) <= 0 && (uB.hasCollidedCooldown || 0) <= 0) {
                uA.hasCollidedCooldown = 1.5; // Prevent collision reactions for 1.5s
                uB.hasCollidedCooldown = 1.5;

                // Elastic bounce deflection calculations
                const kA = uA.driftVector.dot(normal);
                const kB = uB.driftVector.dot(normal);
                const force = kA - kB;
                
                uA.driftVector.addScaledVector(normal, -force);
                uB.driftVector.addScaledVector(normal, force);
                
                // Direct collision results in higher tumbling speed (accel contact torque)
                uA.spin.multiplyScalar(1.25);
                uB.spin.multiplyScalar(1.25);
                uA.spin.clampLength(0.012, 0.45);
                uB.spin.clampLength(0.012, 0.45);
                
                // Compute exact contact collision location
                const collisionPos = new THREE.Vector3().addVectors(rA.position, rB.position).multiplyScalar(0.5);
                
                // 1. Physically scale down both asteroids of the collision to show impact mass destruction!
                const shatterThresholdA = (uA.originalScale ? uA.originalScale.x : 1.0) * 0.42;
                const shatterThresholdB = (uB.originalScale ? uB.originalScale.x : 1.0) * 0.42;
                
                const isAShattered = rA.scale.x * 0.80 < shatterThresholdA;
                const isBShattered = rB.scale.x * 0.80 < shatterThresholdB;
                
                // Increase debris count depending on whether either/both completely shattered to dust!
                const shardsBurstCount = (isAShattered ? 22 : 8) + (isBShattered ? 22 : 8) + Math.floor(Math.random() * 8);
                
                if (isAShattered) {
                  rA.visible = false;
                  addTelemetryLog(`HUD DEBRIS CRITERION: ASTEROID_[${i}] SUCCUMBED TO DIRECT IMPACT & SHATTERED ENTIRELY`);
                } else {
                  rA.scale.multiplyScalar(0.80);
                  uA.collisionRadius *= 0.80;
                }
                
                if (isBShattered) {
                  rB.visible = false;
                  addTelemetryLog(`HUD DEBRIS CRITERION: ASTEROID_[${j}] SUCCUMBED TO DIRECT IMPACT & SHATTERED ENTIRELY`);
                } else {
                  rB.scale.multiplyScalar(0.80);
                  uB.collisionRadius *= 0.80;
                }
                
                // 2. Spawn a rich mixed spray of 3D fragments (basaltic rock fragments & glowing orange thermal sparks)!
                for (let s = 0; s < shardsBurstCount; s++) {
                  const isSpark = Math.random() > 0.40;
                  const shardSize = isSpark ? (0.04 + Math.random() * 0.08) : (0.12 + Math.random() * 0.25);
                  
                  // organic craggy geometries
                  const shardGeom = isSpark ? new THREE.TetrahedronGeometry(shardSize, 0) : new THREE.DodecahedronGeometry(shardSize, 0);
                  
                  let shardMat: THREE.Material;
                  if (isSpark) {
                    // Blinding orange thermal spark
                    shardMat = new THREE.MeshStandardMaterial({
                      color: 0xff3b00,
                      emissive: 0xff5500,
                      emissiveIntensity: 5.0 + Math.random() * 3.0,
                      roughness: 0.15,
                      metalness: 0.9,
                      flatShading: true
                    });
                  } else {
                    // Deep volcanic basalt rocky grey fragment
                    shardMat = new THREE.MeshStandardMaterial({
                      color: 0x3a3431,
                      roughness: 0.98,
                      metalness: 0.1,
                      flatShading: true
                    });
                  }
                  
                  const shardMesh = new THREE.Mesh(shardGeom, shardMat);
                  shardMesh.castShadow = false; // Disabled to prevent GPU overhead
                  shardMesh.receiveShadow = false;
                  
                  // Spawn at collision coordinates with tiny procedural offset dispersion
                  shardMesh.position.copy(collisionPos);
                  shardMesh.position.x += (Math.random() - 0.5) * 0.4;
                  shardMesh.position.y += (Math.random() - 0.5) * 0.4;
                  shardMesh.position.z += (Math.random() - 0.5) * 0.4;
                  
                  // Blast shards along contact normal with radial offset
                  const radialDir = new THREE.Vector3(
                     (Math.random() - 0.5),
                     (Math.random() - 0.5),
                     (Math.random() - 0.5)
                  ).normalize();
                  
                  const pushVel = radialDir.addScaledVector(normal, (Math.random() - 0.5) * 2.5).normalize();
                  const dispersionSpeed = 8.0 + Math.random() * 20.0; // intense physical expulsion velocities
                  const velVec = pushVel.multiplyScalar(dispersionSpeed);
                  
                  const rotVec = new THREE.Vector3(
                    (Math.random() - 0.5) * 20,
                    (Math.random() - 0.5) * 20,
                    (Math.random() - 0.5) * 20
                  );
                  
                  scene.add(shardMesh);
                  debrisFieldRef.current.push({ mesh: shardMesh, vel: velVec, rotVel: rotVec, age: 0 });
                }
                
                // Alerts & acoustic crash crunch sounds without screen shake values

// --------------------------------

                  }
                  
                  const shardMesh = new THREE.Mesh(shardGeom, shardMat);
                  shardMesh.castShadow = false; // Disabled to prevent GPU overhead
                  shardMesh.receiveShadow = false;
                  
                  // Spawn at collision coordinates with tiny procedural offset dispersion
                  shardMesh.position.copy(collisionPos);
                  shardMesh.position.x += (Math.random() - 0.5) * 0.4;
                  shardMesh.position.y += (Math.random() - 0.5) * 0.4;
                  shardMesh.position.z += (Math.random() - 0.5) * 0.4;
                  
                  // Blast shards along contact normal with radial offset
                  const radialDir = new THREE.Vector3(
                     (Math.random() - 0.5),
                     (Math.random() - 0.5),
                     (Math.random() - 0.5)
                  ).normalize();
                  
                  const pushVel = radialDir.addScaledVector(normal, (Math.random() - 0.5) * 2.5).normalize();
                  const dispersionSpeed = 8.0 + Math.random() * 20.0; // intense physical expulsion velocities
                  const velVec = pushVel.multiplyScalar(dispersionSpeed);
                  
                  const rotVec = new THREE.Vector3(
                    (Math.random() - 0.5) * 20,
                    (Math.random() - 0.5) * 20,
                    (Math.random() - 0.5) * 20
                  );
                  
                  scene.add(shardMesh);
                  debrisFieldRef.current.push({ mesh: shardMesh, vel: velVec, rotVel: rotVec, age: 0 });
                }
                
                // Alerts & acoustic crash crunch sounds without screen shake values
                playDiagnosticBlip(240 + Math.random() * 140, 0.15); // low crash crunch sound
                addTelemetryLog(`HUD DEBRIS NOTICE: SECTOR COLLISION RECOGNIZED #[ASTEROID_${i} x ASTEROID_${j}]`);
              }
            }
          }
        }

        // SOLID DEBRIS FIELD PIECES ACCELERATION & EXPIRATION ANIMATION LOOP
        const activeDebris = debrisFieldRef.current;
        for (let d = activeDebris.length - 1; d >= 0; d--) {
          const item = activeDebris[d];
          item.age += delta;
          
          item.mesh.position.addScaledVector(item.vel, delta);
          item.mesh.rotation.x += item.rotVel.x * delta;
          item.mesh.rotation.y += item.rotVel.y * delta;
          
          // Slow drag friction absorption (using custom slow-drag qualities for supernova cinematic persistence!)
          const drag = (item as any).drag !== undefined ? (item as any).drag : 0.96;
          item.vel.multiplyScalar(drag);
          
          const maxAge = (item as any).duration !== undefined ? (item as any).duration : 2.2; // fade timeline in seconds with dynamic duration override
          const ratio = item.age / maxAge;
          if (ratio >= 1.0) {
            scene.remove(item.mesh);
            item.mesh.geometry.dispose();
            if (item.mesh.material) {
              const mats = Array.isArray(item.mesh.material) ? item.mesh.material : [item.mesh.material];
              mats.forEach((m) => m.dispose());
            }
            activeDebris.splice(d, 1);
          } else {
            item.mesh.scale.setScalar(1.0 - ratio);
            if (item.mesh.material instanceof THREE.MeshStandardMaterial) {
              item.mesh.material.emissiveIntensity = (1.0 - ratio) * 5.0; // scales emission glow over age
            }
          }
        }

        // High fidelity sparks / embers update loop
        if (explosionSparksRef.current) {
          const sparks = explosionSparksRef.current;
          const geom = sparks.geometry;
          const posAttr = geom.attributes.position;
          const uD = (sparks as any).userData;
          
          uD.age += delta;
          const ratio = uD.age / uD.maxAge;
          
          if (ratio >= 1.0) {
            scene.remove(sparks);
            geom.dispose();
            if (sparks.material instanceof THREE.Material) sparks.material.dispose();
            explosionSparksRef.current = null;
          } else {
            const arr = posAttr.array as Float32Array;
            const vels = uD.velocities as THREE.Vector3[];
            for (let i = 0; i < vels.length; i++) {
              arr[i * 3] += vels[i].x * delta;
              arr[i * 3 + 1] += vels[i].y * delta;
              arr[i * 3 + 2] += vels[i].z * delta;
              
              // Apply drag friction deceleration
              vels[i].multiplyScalar(0.975);
            }
            posAttr.needsUpdate = true;
            
            if (sparks.material instanceof THREE.PointsMaterial) {
              sparks.material.opacity = 1.0 - ratio;
              sparks.material.size = 3.5 * (1.0 - ratio * 0.4);
            }
          }
        }

        // Shearing update for overlapping video layers & new flares to mimic dimensional 3D fluid expansion
        const vPlane1 = scene.getObjectByName('explosion_video_plane_1') as THREE.Mesh;

// --------------------------------

                  // Blast shards along contact normal with radial offset
                  const radialDir = new THREE.Vector3(
                     (Math.random() - 0.5),
                     (Math.random() - 0.5),
                     (Math.random() - 0.5)
                  ).normalize();
                  
                  const pushVel = radialDir.addScaledVector(normal, (Math.random() - 0.5) * 2.5).normalize();
                  const dispersionSpeed = 8.0 + Math.random() * 20.0; // intense physical expulsion velocities
                  const velVec = pushVel.multiplyScalar(dispersionSpeed);
                  
                  const rotVec = new THREE.Vector3(
                    (Math.random() - 0.5) * 20,
                    (Math.random() - 0.5) * 20,
                    (Math.random() - 0.5) * 20
                  );
                  
                  scene.add(shardMesh);
                  debrisFieldRef.current.push({ mesh: shardMesh, vel: velVec, rotVel: rotVec, age: 0 });
                }
                
                // Alerts & acoustic crash crunch sounds without screen shake values
                playDiagnosticBlip(240 + Math.random() * 140, 0.15); // low crash crunch sound
                addTelemetryLog(`HUD DEBRIS NOTICE: SECTOR COLLISION RECOGNIZED #[ASTEROID_${i} x ASTEROID_${j}]`);
              }
            }
          }
        }

        // SOLID DEBRIS FIELD PIECES ACCELERATION & EXPIRATION ANIMATION LOOP
        const activeDebris = debrisFieldRef.current;
        for (let d = activeDebris.length - 1; d >= 0; d--) {
          const item = activeDebris[d];
          item.age += delta;
          
          item.mesh.position.addScaledVector(item.vel, delta);
          item.mesh.rotation.x += item.rotVel.x * delta;
          item.mesh.rotation.y += item.rotVel.y * delta;
          
          // Slow drag friction absorption (using custom slow-drag qualities for supernova cinematic persistence!)
          const drag = (item as any).drag !== undefined ? (item as any).drag : 0.96;
          item.vel.multiplyScalar(drag);
          
          const maxAge = (item as any).duration !== undefined ? (item as any).duration : 2.2; // fade timeline in seconds with dynamic duration override
          const ratio = item.age / maxAge;
          if (ratio >= 1.0) {
            scene.remove(item.mesh);
            item.mesh.geometry.dispose();
            if (item.mesh.material) {
              const mats = Array.isArray(item.mesh.material) ? item.mesh.material : [item.mesh.material];
              mats.forEach((m) => m.dispose());
            }
            activeDebris.splice(d, 1);
          } else {
            item.mesh.scale.setScalar(1.0 - ratio);
            if (item.mesh.material instanceof THREE.MeshStandardMaterial) {
              item.mesh.material.emissiveIntensity = (1.0 - ratio) * 5.0; // scales emission glow over age
            }
          }
        }

        // High fidelity sparks / embers update loop
        if (explosionSparksRef.current) {
          const sparks = explosionSparksRef.current;
          const geom = sparks.geometry;
          const posAttr = geom.attributes.position;
          const uD = (sparks as any).userData;
          
          uD.age += delta;
          const ratio = uD.age / uD.maxAge;
          
          if (ratio >= 1.0) {
            scene.remove(sparks);
            geom.dispose();
            if (sparks.material instanceof THREE.Material) sparks.material.dispose();
            explosionSparksRef.current = null;
          } else {
            const arr = posAttr.array as Float32Array;
            const vels = uD.velocities as THREE.Vector3[];
            for (let i = 0; i < vels.length; i++) {
              arr[i * 3] += vels[i].x * delta;
              arr[i * 3 + 1] += vels[i].y * delta;
              arr[i * 3 + 2] += vels[i].z * delta;
              
              // Apply drag friction deceleration
              vels[i].multiplyScalar(0.975);
            }
            posAttr.needsUpdate = true;
            
            if (sparks.material instanceof THREE.PointsMaterial) {
              sparks.material.opacity = 1.0 - ratio;
              sparks.material.size = 3.5 * (1.0 - ratio * 0.4);
            }
          }
        }

        // Shearing update for overlapping video layers & new flares to mimic dimensional 3D fluid expansion
        const vPlane1 = scene.getObjectByName('explosion_video_plane_1') as THREE.Mesh;
        const vPlane2 = scene.getObjectByName('explosion_video_plane_2') as THREE.Mesh;
        const vPlane3 = scene.getObjectByName('explosion_video_plane_3') as THREE.Mesh;
        const vPlane4 = scene.getObjectByName('explosion_video_plane_4') as THREE.Mesh;

        if (vPlane1 && vPlane1.visible) {
          vPlane1.rotation.z += 0.05 * delta;
          vPlane1.position.x = Math.sin(now * 0.0018) * 0.25;
          vPlane1.position.y = Math.cos(now * 0.0015) * 0.20;
        }
        if (vPlane2 && vPlane2.visible) {
          vPlane2.rotation.z -= 0.082 * delta;
          vPlane2.position.x = -Math.cos(now * 0.0012) * 0.18;

// --------------------------------

                  const radialDir = new THREE.Vector3(
                     (Math.random() - 0.5),
                     (Math.random() - 0.5),
                     (Math.random() - 0.5)
                  ).normalize();
                  
                  const pushVel = radialDir.addScaledVector(normal, (Math.random() - 0.5) * 2.5).normalize();
                  const dispersionSpeed = 8.0 + Math.random() * 20.0; // intense physical expulsion velocities
                  const velVec = pushVel.multiplyScalar(dispersionSpeed);
                  
                  const rotVec = new THREE.Vector3(
                    (Math.random() - 0.5) * 20,
                    (Math.random() - 0.5) * 20,
                    (Math.random() - 0.5) * 20
                  );
                  
                  scene.add(shardMesh);
                  debrisFieldRef.current.push({ mesh: shardMesh, vel: velVec, rotVel: rotVec, age: 0 });
                }
                
                // Alerts & acoustic crash crunch sounds without screen shake values
                playDiagnosticBlip(240 + Math.random() * 140, 0.15); // low crash crunch sound
                addTelemetryLog(`HUD DEBRIS NOTICE: SECTOR COLLISION RECOGNIZED #[ASTEROID_${i} x ASTEROID_${j}]`);
              }
            }
          }
        }

        // SOLID DEBRIS FIELD PIECES ACCELERATION & EXPIRATION ANIMATION LOOP
        const activeDebris = debrisFieldRef.current;
        for (let d = activeDebris.length - 1; d >= 0; d--) {
          const item = activeDebris[d];
          item.age += delta;
          
          item.mesh.position.addScaledVector(item.vel, delta);
          item.mesh.rotation.x += item.rotVel.x * delta;
          item.mesh.rotation.y += item.rotVel.y * delta;
          
          // Slow drag friction absorption (using custom slow-drag qualities for supernova cinematic persistence!)
          const drag = (item as any).drag !== undefined ? (item as any).drag : 0.96;
          item.vel.multiplyScalar(drag);
          
          const maxAge = (item as any).duration !== undefined ? (item as any).duration : 2.2; // fade timeline in seconds with dynamic duration override
          const ratio = item.age / maxAge;
          if (ratio >= 1.0) {
            scene.remove(item.mesh);
            item.mesh.geometry.dispose();
            if (item.mesh.material) {
              const mats = Array.isArray(item.mesh.material) ? item.mesh.material : [item.mesh.material];
              mats.forEach((m) => m.dispose());
            }
            activeDebris.splice(d, 1);
          } else {
            item.mesh.scale.setScalar(1.0 - ratio);
            if (item.mesh.material instanceof THREE.MeshStandardMaterial) {
              item.mesh.material.emissiveIntensity = (1.0 - ratio) * 5.0; // scales emission glow over age
            }
          }
        }

        // High fidelity sparks / embers update loop
        if (explosionSparksRef.current) {
          const sparks = explosionSparksRef.current;
          const geom = sparks.geometry;
          const posAttr = geom.attributes.position;
          const uD = (sparks as any).userData;
          
          uD.age += delta;
          const ratio = uD.age / uD.maxAge;
          
          if (ratio >= 1.0) {
            scene.remove(sparks);
            geom.dispose();
            if (sparks.material instanceof THREE.Material) sparks.material.dispose();
            explosionSparksRef.current = null;
          } else {
            const arr = posAttr.array as Float32Array;
            const vels = uD.velocities as THREE.Vector3[];
            for (let i = 0; i < vels.length; i++) {
              arr[i * 3] += vels[i].x * delta;
              arr[i * 3 + 1] += vels[i].y * delta;
              arr[i * 3 + 2] += vels[i].z * delta;
              
              // Apply drag friction deceleration
              vels[i].multiplyScalar(0.975);
            }
            posAttr.needsUpdate = true;
            
            if (sparks.material instanceof THREE.PointsMaterial) {
              sparks.material.opacity = 1.0 - ratio;
              sparks.material.size = 3.5 * (1.0 - ratio * 0.4);
            }
          }
        }

        // Shearing update for overlapping video layers & new flares to mimic dimensional 3D fluid expansion
        const vPlane1 = scene.getObjectByName('explosion_video_plane_1') as THREE.Mesh;
        const vPlane2 = scene.getObjectByName('explosion_video_plane_2') as THREE.Mesh;
        const vPlane3 = scene.getObjectByName('explosion_video_plane_3') as THREE.Mesh;
        const vPlane4 = scene.getObjectByName('explosion_video_plane_4') as THREE.Mesh;

        if (vPlane1 && vPlane1.visible) {
          vPlane1.rotation.z += 0.05 * delta;
          vPlane1.position.x = Math.sin(now * 0.0018) * 0.25;
          vPlane1.position.y = Math.cos(now * 0.0015) * 0.20;
        }
        if (vPlane2 && vPlane2.visible) {
          vPlane2.rotation.z -= 0.082 * delta;
          vPlane2.position.x = -Math.cos(now * 0.0012) * 0.18;
          vPlane2.position.y = Math.sin(now * 0.0014) * 0.15;

// --------------------------------

                     (Math.random() - 0.5),
                     (Math.random() - 0.5),
                     (Math.random() - 0.5)
                  ).normalize();
                  
                  const pushVel = radialDir.addScaledVector(normal, (Math.random() - 0.5) * 2.5).normalize();
                  const dispersionSpeed = 8.0 + Math.random() * 20.0; // intense physical expulsion velocities
                  const velVec = pushVel.multiplyScalar(dispersionSpeed);
                  
                  const rotVec = new THREE.Vector3(
                    (Math.random() - 0.5) * 20,
                    (Math.random() - 0.5) * 20,
                    (Math.random() - 0.5) * 20
                  );
                  
                  scene.add(shardMesh);
                  debrisFieldRef.current.push({ mesh: shardMesh, vel: velVec, rotVel: rotVec, age: 0 });
                }
                
                // Alerts & acoustic crash crunch sounds without screen shake values
                playDiagnosticBlip(240 + Math.random() * 140, 0.15); // low crash crunch sound
                addTelemetryLog(`HUD DEBRIS NOTICE: SECTOR COLLISION RECOGNIZED #[ASTEROID_${i} x ASTEROID_${j}]`);
              }
            }
          }
        }

        // SOLID DEBRIS FIELD PIECES ACCELERATION & EXPIRATION ANIMATION LOOP
        const activeDebris = debrisFieldRef.current;
        for (let d = activeDebris.length - 1; d >= 0; d--) {
          const item = activeDebris[d];
          item.age += delta;
          
          item.mesh.position.addScaledVector(item.vel, delta);
          item.mesh.rotation.x += item.rotVel.x * delta;
          item.mesh.rotation.y += item.rotVel.y * delta;
          
          // Slow drag friction absorption (using custom slow-drag qualities for supernova cinematic persistence!)
          const drag = (item as any).drag !== undefined ? (item as any).drag : 0.96;
          item.vel.multiplyScalar(drag);
          
          const maxAge = (item as any).duration !== undefined ? (item as any).duration : 2.2; // fade timeline in seconds with dynamic duration override
          const ratio = item.age / maxAge;
          if (ratio >= 1.0) {
            scene.remove(item.mesh);
            item.mesh.geometry.dispose();
            if (item.mesh.material) {
              const mats = Array.isArray(item.mesh.material) ? item.mesh.material : [item.mesh.material];
              mats.forEach((m) => m.dispose());
            }
            activeDebris.splice(d, 1);
          } else {
            item.mesh.scale.setScalar(1.0 - ratio);
            if (item.mesh.material instanceof THREE.MeshStandardMaterial) {
              item.mesh.material.emissiveIntensity = (1.0 - ratio) * 5.0; // scales emission glow over age
            }
          }
        }

        // High fidelity sparks / embers update loop
        if (explosionSparksRef.current) {
          const sparks = explosionSparksRef.current;
          const geom = sparks.geometry;
          const posAttr = geom.attributes.position;
          const uD = (sparks as any).userData;
          
          uD.age += delta;
          const ratio = uD.age / uD.maxAge;
          
          if (ratio >= 1.0) {
            scene.remove(sparks);
            geom.dispose();
            if (sparks.material instanceof THREE.Material) sparks.material.dispose();
            explosionSparksRef.current = null;
          } else {
            const arr = posAttr.array as Float32Array;
            const vels = uD.velocities as THREE.Vector3[];
            for (let i = 0; i < vels.length; i++) {
              arr[i * 3] += vels[i].x * delta;
              arr[i * 3 + 1] += vels[i].y * delta;
              arr[i * 3 + 2] += vels[i].z * delta;
              
              // Apply drag friction deceleration
              vels[i].multiplyScalar(0.975);
            }
            posAttr.needsUpdate = true;
            
            if (sparks.material instanceof THREE.PointsMaterial) {
              sparks.material.opacity = 1.0 - ratio;
              sparks.material.size = 3.5 * (1.0 - ratio * 0.4);
            }
          }
        }

        // Shearing update for overlapping video layers & new flares to mimic dimensional 3D fluid expansion
        const vPlane1 = scene.getObjectByName('explosion_video_plane_1') as THREE.Mesh;
        const vPlane2 = scene.getObjectByName('explosion_video_plane_2') as THREE.Mesh;
        const vPlane3 = scene.getObjectByName('explosion_video_plane_3') as THREE.Mesh;
        const vPlane4 = scene.getObjectByName('explosion_video_plane_4') as THREE.Mesh;

        if (vPlane1 && vPlane1.visible) {
          vPlane1.rotation.z += 0.05 * delta;
          vPlane1.position.x = Math.sin(now * 0.0018) * 0.25;
          vPlane1.position.y = Math.cos(now * 0.0015) * 0.20;
        }
        if (vPlane2 && vPlane2.visible) {
          vPlane2.rotation.z -= 0.082 * delta;
          vPlane2.position.x = -Math.cos(now * 0.0012) * 0.18;
          vPlane2.position.y = Math.sin(now * 0.0014) * 0.15;
        }

// --------------------------------

                playDiagnosticBlip(240 + Math.random() * 140, 0.15); // low crash crunch sound
                addTelemetryLog(`HUD DEBRIS NOTICE: SECTOR COLLISION RECOGNIZED #[ASTEROID_${i} x ASTEROID_${j}]`);
              }
            }
          }
        }

        // SOLID DEBRIS FIELD PIECES ACCELERATION & EXPIRATION ANIMATION LOOP
        const activeDebris = debrisFieldRef.current;
        for (let d = activeDebris.length - 1; d >= 0; d--) {
          const item = activeDebris[d];
          item.age += delta;
          
          item.mesh.position.addScaledVector(item.vel, delta);
          item.mesh.rotation.x += item.rotVel.x * delta;
          item.mesh.rotation.y += item.rotVel.y * delta;
          
          // Slow drag friction absorption (using custom slow-drag qualities for supernova cinematic persistence!)
          const drag = (item as any).drag !== undefined ? (item as any).drag : 0.96;
          item.vel.multiplyScalar(drag);
          
          const maxAge = (item as any).duration !== undefined ? (item as any).duration : 2.2; // fade timeline in seconds with dynamic duration override
          const ratio = item.age / maxAge;
          if (ratio >= 1.0) {
            scene.remove(item.mesh);
            item.mesh.geometry.dispose();
            if (item.mesh.material) {
              const mats = Array.isArray(item.mesh.material) ? item.mesh.material : [item.mesh.material];
              mats.forEach((m) => m.dispose());
            }
            activeDebris.splice(d, 1);
          } else {
            item.mesh.scale.setScalar(1.0 - ratio);
            if (item.mesh.material instanceof THREE.MeshStandardMaterial) {
              item.mesh.material.emissiveIntensity = (1.0 - ratio) * 5.0; // scales emission glow over age
            }
          }
        }

        // High fidelity sparks / embers update loop
        if (explosionSparksRef.current) {
          const sparks = explosionSparksRef.current;
          const geom = sparks.geometry;
          const posAttr = geom.attributes.position;
          const uD = (sparks as any).userData;
          
          uD.age += delta;
          const ratio = uD.age / uD.maxAge;
          
          if (ratio >= 1.0) {
            scene.remove(sparks);
            geom.dispose();
            if (sparks.material instanceof THREE.Material) sparks.material.dispose();
            explosionSparksRef.current = null;
          } else {
            const arr = posAttr.array as Float32Array;
            const vels = uD.velocities as THREE.Vector3[];
            for (let i = 0; i < vels.length; i++) {
              arr[i * 3] += vels[i].x * delta;
              arr[i * 3 + 1] += vels[i].y * delta;
              arr[i * 3 + 2] += vels[i].z * delta;
              
              // Apply drag friction deceleration
              vels[i].multiplyScalar(0.975);
            }
            posAttr.needsUpdate = true;
            
            if (sparks.material instanceof THREE.PointsMaterial) {
              sparks.material.opacity = 1.0 - ratio;
              sparks.material.size = 3.5 * (1.0 - ratio * 0.4);
            }
          }
        }

        // Shearing update for overlapping video layers & new flares to mimic dimensional 3D fluid expansion
        const vPlane1 = scene.getObjectByName('explosion_video_plane_1') as THREE.Mesh;
        const vPlane2 = scene.getObjectByName('explosion_video_plane_2') as THREE.Mesh;
        const vPlane3 = scene.getObjectByName('explosion_video_plane_3') as THREE.Mesh;
        const vPlane4 = scene.getObjectByName('explosion_video_plane_4') as THREE.Mesh;

        if (vPlane1 && vPlane1.visible) {
          vPlane1.rotation.z += 0.05 * delta;
          vPlane1.position.x = Math.sin(now * 0.0018) * 0.25;
          vPlane1.position.y = Math.cos(now * 0.0015) * 0.20;
        }
        if (vPlane2 && vPlane2.visible) {
          vPlane2.rotation.z -= 0.082 * delta;
          vPlane2.position.x = -Math.cos(now * 0.0012) * 0.18;
          vPlane2.position.y = Math.sin(now * 0.0014) * 0.15;
        }
        if (vPlane3 && vPlane3.visible) {
          vPlane3.rotation.z += 0.12 * delta;
          vPlane3.position.x = Math.sin(now * 0.0022) * 0.12;
          vPlane3.position.y = -Math.cos(now * 0.0019) * 0.10;
        }
        if (vPlane4 && vPlane4.visible) {
          vPlane4.rotation.z -= 0.045 * delta;
          vPlane4.position.x = -Math.sin(now * 0.0009) * 0.30;
          vPlane4.position.y = Math.cos(now * 0.0011) * 0.25;
        }

        // Reactive scale, position, visibility, and thermal cooling materials sync for newly emerged logo model
        if (logoModelRef.current) {
          if (currentPhase === 'INIT') {
            const tlTime = cinematicTimelineRef.current ? cinematicTimelineRef.current.time() : 0;
            logoModelRef.current.visible = tlTime >= 7.0;

            // Apply throwing position on Z axis
            let logoZ = logoZRef.current;
            if (isNaN(logoZ) || !isFinite(logoZ)) {

// --------------------------------

          mat4.opacity = 0.0;
          vPlane4.visible = true;

          // Deep background base layer supporting glow
          gsap.delayedCall(0.28, () => {
            gsap.to(mat4, {
              opacity: 0.85,
              duration: 0.18,
              ease: 'linear',
              onComplete: () => {
                gsap.to(mat4, {
                  opacity: 0,
                  duration: 5.0,
                  ease: 'sine.inOut',
                  onComplete: () => {
                    vPlane4.visible = false;
                  }
                });
              }
            });

            gsap.to(vPlane4.scale, {
              x: 1.4,
              y: 1.4,
              duration: 5.4,
              ease: 'sine.out'
            });
          });
        }

        // Spawn a magnificent, hyper-photorealistic stellar firestorm of 520+ multi-spectral 3D debris shards violently shooting in all directions!
        const burstCount = 520;
        for (let s = 0; s < burstCount; s++) {
          const typeVal = Math.random();
          const shardSize = 0.05 + Math.random() * 0.38; // extremely high variation in chunk scale
          
          let shardGeom: THREE.BufferGeometry;
          let shardMat: THREE.Material;
          
          if (typeVal > 0.65) {
            // Category A: Golden molten core droplets (smooth, high metalness, yellow-white emission)
            shardGeom = new THREE.IcosahedronGeometry(shardSize, 1);
            shardMat = new THREE.MeshStandardMaterial({
              color: 0xffea9f,
              emissive: 0xffaa00,
              emissiveIntensity: 8.0 + Math.random() * 6.0,
              roughness: 0.05,
              metalness: 0.98,
              flatShading: false
            });
          } else if (typeVal > 0.30) {
            // Category B: Stony outer crust fragments (rough, craggy dodecahedrons basalt grey) with glowing red magma seams
            shardGeom = new THREE.DodecahedronGeometry(shardSize, 0);
            shardMat = new THREE.MeshStandardMaterial({
              color: 0x332a26,
              emissive: 0xff3b00,
              emissiveIntensity: 3.5,
              roughness: 0.95,
              metalness: 0.15,
              flatShading: true
            });
          } else {
            // Category C: High-energy electric plasma bolts (tetrahedrons, glowing hot turquoise/cyan)
            shardGeom = new THREE.TetrahedronGeometry(shardSize, 0);
            shardMat = new THREE.MeshStandardMaterial({
              color: 0x5dfdfa,
              emissive: 0x00beff,
              emissiveIntensity: 12.0 + Math.random() * 8.0,
              roughness: 0.1,
              metalness: 0.9,
              flatShading: true
            });
          }
          
          const shardMesh = new THREE.Mesh(shardGeom, shardMat);
          
          shardMesh.position.set(
            (Math.random() - 0.5) * 18.0,
            (Math.random() - 0.5) * 18.0,
            -200.0
          );
          
          // Compute true spherical 3D direction vectors (bursts in all 360-degree directions!)
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos((Math.random() * 2) - 1);
          const dx = Math.sin(phi) * Math.cos(theta);
          const dy = Math.sin(phi) * Math.sin(theta);
          const dz = Math.cos(phi);
          
          // Blazing kinetic ejection speeds with wide variety
          const speed = 12.0 + Math.random() * 115.0;
          const velVec = new THREE.Vector3(dx * speed, dy * speed, dz * speed);
          
          // Heavy rotational spinning rates
          const rotVec = new THREE.Vector3(
            (Math.random() - 0.5) * 25,
            (Math.random() - 0.5) * 25,
            (Math.random() - 0.5) * 25
          );
          
          shardMesh.castShadow = false; // Disabled to prevent GPU out-of-memory crashes
          shardMesh.receiveShadow = false;
          scene.add(shardMesh);
          
          // Store customized high-performance values (longer life, lower friction drag) for cinematic expansion!
          debrisFieldRef.current.push({
            mesh: shardMesh,
            vel: velVec,
            rotVel: rotVec,
            age: 0,

// --------------------------------

          
          shardMesh.position.set(
            (Math.random() - 0.5) * 18.0,
            (Math.random() - 0.5) * 18.0,
            -200.0
          );
          
          // Compute true spherical 3D direction vectors (bursts in all 360-degree directions!)
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos((Math.random() * 2) - 1);
          const dx = Math.sin(phi) * Math.cos(theta);
          const dy = Math.sin(phi) * Math.sin(theta);
          const dz = Math.cos(phi);
          
          // Blazing kinetic ejection speeds with wide variety
          const speed = 12.0 + Math.random() * 115.0;
          const velVec = new THREE.Vector3(dx * speed, dy * speed, dz * speed);
          
          // Heavy rotational spinning rates
          const rotVec = new THREE.Vector3(
            (Math.random() - 0.5) * 25,
            (Math.random() - 0.5) * 25,
            (Math.random() - 0.5) * 25
          );
          
          shardMesh.castShadow = false; // Disabled to prevent GPU out-of-memory crashes
          shardMesh.receiveShadow = false;
          scene.add(shardMesh);
          
          // Store customized high-performance values (longer life, lower friction drag) for cinematic expansion!
          debrisFieldRef.current.push({
            mesh: shardMesh,
            vel: velVec,
            rotVel: rotVec,
            age: 0,
            duration: 4.8 + Math.random() * 2.8, // custom persistent lifespans
            drag: 0.985 // lower friction drag so they continue coasting into deep space!
          } as any);
        }
      }

      // 4. SHATTER ALL ASTEROIDS IN THE VICINITY (Physical Asteroid Fracturing Engine!)
      if (scene) {
        asteroidsRef.current.forEach((rock) => {
          if (!rock.visible) return;
          
          // Determine the scale profile of the rock to configure fragment size
          const rockScale = rock.scale.x; 
          const shardCount = 5 + Math.floor(Math.random() * 3); // 5-7 shards per asteroid

          for (let f = 0; f < shardCount; f++) {
            const size = (0.15 + Math.random() * 0.35) * rockScale * 0.6;
            const fragGeom = new THREE.DodecahedronGeometry(size, 0); // craggy organic dodecahedrons
            const fragMat = new THREE.MeshStandardMaterial({
              color: 0x3d3835, // basatic gray asteroid matter
              roughness: 0.9,
              metalness: 0.1,
              flatShading: true,
            });
            const fragMesh = new THREE.Mesh(fragGeom, fragMat);
            
            // Set fragment position directly at the asteroid's core coordinates
            fragMesh.position.copy(rock.position);
            fragMesh.position.x += (Math.random() - 0.5) * size * 2;
            fragMesh.position.y += (Math.random() - 0.5) * size * 2;
            fragMesh.position.z += (Math.random() - 0.5) * size * 2;
            
            // Compute expansion ejection vector starting directly outward from the big bang center (0, 0, -200)
            const outward = new THREE.Vector3().subVectors(fragMesh.position, new THREE.Vector3(0, 0, -200));
            if (outward.lengthSq() < 0.01) outward.set(0, 1, 0); // fallback upward push
            outward.normalize();
            
            // Apply extremely energetic kinetic velocities
            const blastForce = 22.0 + Math.random() * 26.0;
            const pushVelocity = outward.multiplyScalar(blastForce);
            
            // Combine with the asteroid's forward drift vector for total impulse momentum!
            const finalVel = rock.userData.driftVector ? rock.userData.driftVector.clone().add(pushVelocity) : pushVelocity;
            
            const finalRot = new THREE.Vector3(
              (Math.random() - 0.5) * 15,
              (Math.random() - 0.5) * 15,
              (Math.random() - 0.5) * 15
            );
            
            fragMesh.castShadow = false; // Disabled to save draw calls and prevent GPU crash
            fragMesh.receiveShadow = false;
            scene.add(fragMesh);
            
            // Register into the global physics updates tracker for continuous translation
            debrisFieldRef.current.push({
              mesh: fragMesh,
              vel: finalVel,
              rotVel: finalRot,
              age: 0
            });
          }
          
          // Disable the solid asteroid instantly to mimic perfect physical disintegration!
          rock.visible = false;
        });
      }

      // 5. Trigger Orange/Blue flash light explosion (ambient volumetric glow inside cockpit)
      // Transition from blinding white hot start to orange, then deep space cooling red glow
      if (explosionLightRef.current) {
        const light = explosionLightRef.current;
        light.color.setHex(0xffffff);
        gsap.to(light, {
          intensity: 180,

// --------------------------------

            
            // Set fragment position directly at the asteroid's core coordinates
            fragMesh.position.copy(rock.position);
            fragMesh.position.x += (Math.random() - 0.5) * size * 2;
            fragMesh.position.y += (Math.random() - 0.5) * size * 2;
            fragMesh.position.z += (Math.random() - 0.5) * size * 2;
            
            // Compute expansion ejection vector starting directly outward from the big bang center (0, 0, -200)
            const outward = new THREE.Vector3().subVectors(fragMesh.position, new THREE.Vector3(0, 0, -200));
            if (outward.lengthSq() < 0.01) outward.set(0, 1, 0); // fallback upward push
            outward.normalize();
            
            // Apply extremely energetic kinetic velocities
            const blastForce = 22.0 + Math.random() * 26.0;
            const pushVelocity = outward.multiplyScalar(blastForce);
            
            // Combine with the asteroid's forward drift vector for total impulse momentum!
            const finalVel = rock.userData.driftVector ? rock.userData.driftVector.clone().add(pushVelocity) : pushVelocity;
            
            const finalRot = new THREE.Vector3(
              (Math.random() - 0.5) * 15,
              (Math.random() - 0.5) * 15,
              (Math.random() - 0.5) * 15
            );
            
            fragMesh.castShadow = false; // Disabled to save draw calls and prevent GPU crash
            fragMesh.receiveShadow = false;
            scene.add(fragMesh);
            
            // Register into the global physics updates tracker for continuous translation
            debrisFieldRef.current.push({
              mesh: fragMesh,
              vel: finalVel,
              rotVel: finalRot,
              age: 0
            });
          }
          
          // Disable the solid asteroid instantly to mimic perfect physical disintegration!
          rock.visible = false;
        });
      }

      // 5. Trigger Orange/Blue flash light explosion (ambient volumetric glow inside cockpit)
      // Transition from blinding white hot start to orange, then deep space cooling red glow
      if (explosionLightRef.current) {
        const light = explosionLightRef.current;
        light.color.setHex(0xffffff);
        gsap.to(light, {
          intensity: 180,
          duration: 0.12,
          ease: 'power4.out',
          onComplete: () => {
            gsap.to(light.color, {
              r: 1.0,
              g: 0.4,
              b: 0.0, // shift to hot copper orange
              duration: 0.8,
              ease: 'power1.out',
              onComplete: () => {
                gsap.to(light.color, {
                  r: 0.4,
                  g: 0.0,
                  b: 0.0, // cool down to deep gas red
                  duration: 2.2,
                  ease: 'power1.out'
                });
              }
            });
            gsap.to(light, {
              intensity: 0,
              duration: 3.5,
              ease: 'power2.out',
            });
          }
        });
      }

    }, [], 7.0);

    // 7.1s: The brand new logo is dynamically synthesized from the nuclear firestorm!
    tl.call(() => {
      addTelemetryLog('DIAGNOSTICS: NUCLEATION VECTOR DETECTED... SYNTHESIZING LOGO CORE');
      playDiagnosticBlip(920, 0.12);
    }, [], 7.1);

    // Majestic expansion of logo scale from 0.001 to 28.0 via animating the ref
    tl.to(logoScaleRef, {
      current: 28.0,
      duration: 5.6,
      ease: 'power3.out',
    }, 7.1);

    // Kinematic Supernova Blast: Flings the logo forward towards the cockpit!
    tl.to(logoZRef, {
      current: -25,           // MASSIVE throw distance (flung almost all the way to the cockpit!)
      duration: 1.0,
      ease: 'power3.out',
    }, 7.0);

    // Dynamic recovery: floats back to its deep space alignment
    tl.to(logoZRef, {
      current: -200,
      duration: 6.5,
      ease: 'power2.out',
    }, 8.0);

    // Thermodynamic real-time cooling materials simulation via animating the ref
    tl.to(logoHeatRef, {
      current: 0.0,

// --------------------------------
