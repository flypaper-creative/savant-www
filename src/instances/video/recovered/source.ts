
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
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Beautiful high-fidelity soft shadows
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      aspect,

// --------------------------------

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
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Beautiful high-fidelity soft shadows
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      aspect,
      0.1,

// --------------------------------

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
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Beautiful high-fidelity soft shadows
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      aspect,
      0.1,
      1000

// --------------------------------

    const dustMaterial = new THREE.PointsMaterial({
      size: 0.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustClouds = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustClouds);

    // 2B. Warp Speed Trajectory rings (Hexagonal cockpit-surrounding highway structures)
    const warpTunnelGroup = new THREE.Group();
    const tunnelRingsList: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>[] = [];
    const tunnelRingCount = 12;
    for (let i = 0; i < tunnelRingCount; i++) {
      const ringGeom = new THREE.TorusGeometry(5.2, 0.03, 4, 6);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00f2ff),
        transparent: true,
        opacity: 0,
        wireframe: true,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({

// --------------------------------

      size: 0.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustClouds = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustClouds);

    // 2B. Warp Speed Trajectory rings (Hexagonal cockpit-surrounding highway structures)
    const warpTunnelGroup = new THREE.Group();
    const tunnelRingsList: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>[] = [];
    const tunnelRingCount = 12;
    for (let i = 0; i < tunnelRingCount; i++) {
      const ringGeom = new THREE.TorusGeometry(5.2, 0.03, 4, 6);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00f2ff),
        transparent: true,
        opacity: 0,
        wireframe: true,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,

// --------------------------------

      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustClouds = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustClouds);

    // 2B. Warp Speed Trajectory rings (Hexagonal cockpit-surrounding highway structures)
    const warpTunnelGroup = new THREE.Group();
    const tunnelRingsList: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>[] = [];
    const tunnelRingCount = 12;
    for (let i = 0; i < tunnelRingCount; i++) {
      const ringGeom = new THREE.TorusGeometry(5.2, 0.03, 4, 6);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00f2ff),
        transparent: true,
        opacity: 0,
        wireframe: true,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,

// --------------------------------

      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustClouds = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustClouds);

    // 2B. Warp Speed Trajectory rings (Hexagonal cockpit-surrounding highway structures)
    const warpTunnelGroup = new THREE.Group();
    const tunnelRingsList: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>[] = [];
    const tunnelRingCount = 12;
    for (let i = 0; i < tunnelRingCount; i++) {
      const ringGeom = new THREE.TorusGeometry(5.2, 0.03, 4, 6);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00f2ff),
        transparent: true,
        opacity: 0,
        wireframe: true,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,

// --------------------------------

      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustClouds = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustClouds);

    // 2B. Warp Speed Trajectory rings (Hexagonal cockpit-surrounding highway structures)
    const warpTunnelGroup = new THREE.Group();
    const tunnelRingsList: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>[] = [];
    const tunnelRingCount = 12;
    for (let i = 0; i < tunnelRingCount; i++) {
      const ringGeom = new THREE.TorusGeometry(5.2, 0.03, 4, 6);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00f2ff),
        transparent: true,
        opacity: 0,
        wireframe: true,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,

// --------------------------------

      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustClouds = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustClouds);

    // 2B. Warp Speed Trajectory rings (Hexagonal cockpit-surrounding highway structures)
    const warpTunnelGroup = new THREE.Group();
    const tunnelRingsList: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>[] = [];
    const tunnelRingCount = 12;
    for (let i = 0; i < tunnelRingCount; i++) {
      const ringGeom = new THREE.TorusGeometry(5.2, 0.03, 4, 6);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00f2ff),
        transparent: true,
        opacity: 0,
        wireframe: true,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,

// --------------------------------

      depthWrite: false,
    });
    const dustClouds = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustClouds);

    // 2B. Warp Speed Trajectory rings (Hexagonal cockpit-surrounding highway structures)
    const warpTunnelGroup = new THREE.Group();
    const tunnelRingsList: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>[] = [];
    const tunnelRingCount = 12;
    for (let i = 0; i < tunnelRingCount; i++) {
      const ringGeom = new THREE.TorusGeometry(5.2, 0.03, 4, 6);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00f2ff),
        transparent: true,
        opacity: 0,
        wireframe: true,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,

// --------------------------------

    const dustClouds = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustClouds);

    // 2B. Warp Speed Trajectory rings (Hexagonal cockpit-surrounding highway structures)
    const warpTunnelGroup = new THREE.Group();
    const tunnelRingsList: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>[] = [];
    const tunnelRingCount = 12;
    for (let i = 0; i < tunnelRingCount; i++) {
      const ringGeom = new THREE.TorusGeometry(5.2, 0.03, 4, 6);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00f2ff),
        transparent: true,
        opacity: 0,
        wireframe: true,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);

// --------------------------------

    // 2B. Warp Speed Trajectory rings (Hexagonal cockpit-surrounding highway structures)
    const warpTunnelGroup = new THREE.Group();
    const tunnelRingsList: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>[] = [];
    const tunnelRingCount = 12;
    for (let i = 0; i < tunnelRingCount; i++) {
      const ringGeom = new THREE.TorusGeometry(5.2, 0.03, 4, 6);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00f2ff),
        transparent: true,
        opacity: 0,
        wireframe: true,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';

// --------------------------------

    const warpTunnelGroup = new THREE.Group();
    const tunnelRingsList: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>[] = [];
    const tunnelRingCount = 12;
    for (let i = 0; i < tunnelRingCount; i++) {
      const ringGeom = new THREE.TorusGeometry(5.2, 0.03, 4, 6);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00f2ff),
        transparent: true,
        opacity: 0,
        wireframe: true,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;

// --------------------------------

      const ringGeom = new THREE.TorusGeometry(5.2, 0.03, 4, 6);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00f2ff),
        transparent: true,
        opacity: 0,
        wireframe: true,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');

// --------------------------------

      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00f2ff),
        transparent: true,
        opacity: 0,
        wireframe: true,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

// --------------------------------

        transparent: true,
        opacity: 0,
        wireframe: true,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();

// --------------------------------

        opacity: 0,
        wireframe: true,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();


// --------------------------------

      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();

    const coreGlowGeo = new THREE.PlaneGeometry(300, 300);
    const coreGlowMat = new THREE.MeshBasicMaterial({

// --------------------------------

      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();

    const coreGlowGeo = new THREE.PlaneGeometry(300, 300);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      map: radialGlowTex,

// --------------------------------

      ringMesh.position.set(0, 0, -10 - (i * 12));
      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();

    const coreGlowGeo = new THREE.PlaneGeometry(300, 300);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      map: radialGlowTex,
      transparent: true,

// --------------------------------

      warpTunnelGroup.add(ringMesh);
      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();

    const coreGlowGeo = new THREE.PlaneGeometry(300, 300);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      map: radialGlowTex,
      transparent: true,
      opacity: 0,

// --------------------------------

      tunnelRingsList.push(ringMesh);
    }
    scene.add(warpTunnelGroup);

    // 2C. Photorealistic Video-based Explosion Planes Setup (mimics 3D with overlapping planes in the background to save RAM)
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();

    const coreGlowGeo = new THREE.PlaneGeometry(300, 300);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      map: radialGlowTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,

// --------------------------------

    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.playsInline = true;
    video.muted = true;
    video.loop = false;
    video.preload = 'auto';

    // Direct, fast-loading public CDN video sources representing a breathtaking cosmic nebula explosion
    const src1 = document.createElement('source');
    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();

    const coreGlowGeo = new THREE.PlaneGeometry(300, 300);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      map: radialGlowTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coreGlowMesh = new THREE.Mesh(coreGlowGeo, coreGlowMat);
    coreGlowMesh.position.set(0, 0, -199.5); // position slightly ahead

// --------------------------------

    src1.src = 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Supernova_Explosion_Simulation.webm';
    src1.type = 'video/webm';
    video.appendChild(src1);

    const src2 = document.createElement('source');
    src2.src = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Type_Ia_Supernova_Explosion_Simulation.ogv.360p.vp9.webm';
    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();

    const coreGlowGeo = new THREE.PlaneGeometry(300, 300);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      map: radialGlowTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coreGlowMesh = new THREE.Mesh(coreGlowGeo, coreGlowMat);
    coreGlowMesh.position.set(0, 0, -199.5); // position slightly ahead
    coreGlowMesh.name = 'explosion_core_glow';
    coreGlowMesh.visible = false;
    scene.add(coreGlowMesh);

    const lensFlareGeo = new THREE.PlaneGeometry(900, 160); // extremely wide streak
    const lensFlareMat = new THREE.MeshBasicMaterial({
      map: horizontalFlareTex,
      transparent: true,
      opacity: 0,

// --------------------------------

    src2.type = 'video/webm';
    video.appendChild(src2);

    video.load();
    videoRef.current = video;

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.format = THREE.RGBAFormat;
    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();

    const coreGlowGeo = new THREE.PlaneGeometry(300, 300);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      map: radialGlowTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coreGlowMesh = new THREE.Mesh(coreGlowGeo, coreGlowMat);
    coreGlowMesh.position.set(0, 0, -199.5); // position slightly ahead
    coreGlowMesh.name = 'explosion_core_glow';
    coreGlowMesh.visible = false;
    scene.add(coreGlowMesh);

    const lensFlareGeo = new THREE.PlaneGeometry(900, 160); // extremely wide streak
    const lensFlareMat = new THREE.MeshBasicMaterial({
      map: horizontalFlareTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const lensFlareMesh = new THREE.Mesh(lensFlareGeo, lensFlareMat);
    lensFlareMesh.position.set(0, 0, -199.4); // further forward

// --------------------------------

    videoTextureRef.current = videoTexture;

    // Create 4 overlapping, staggered additive blending layers to mimic genuine 3D spatial thickness
    const explosionPlaneGeo1 = new THREE.PlaneGeometry(280, 280);
    const explosionPlaneMat1 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();

    const coreGlowGeo = new THREE.PlaneGeometry(300, 300);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      map: radialGlowTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coreGlowMesh = new THREE.Mesh(coreGlowGeo, coreGlowMat);
    coreGlowMesh.position.set(0, 0, -199.5); // position slightly ahead
    coreGlowMesh.name = 'explosion_core_glow';
    coreGlowMesh.visible = false;
    scene.add(coreGlowMesh);

    const lensFlareGeo = new THREE.PlaneGeometry(900, 160); // extremely wide streak
    const lensFlareMat = new THREE.MeshBasicMaterial({
      map: horizontalFlareTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const lensFlareMesh = new THREE.Mesh(lensFlareGeo, lensFlareMat);
    lensFlareMesh.position.set(0, 0, -199.4); // further forward
    lensFlareMesh.name = 'explosion_lens_flare';
    lensFlareMesh.visible = false;
    scene.add(lensFlareMesh);

    // Dynamic 3D Shockwave Rings (Expanding plasma field boundaries)
    const shockwaveGeo = new THREE.PlaneGeometry(160, 160);
    const shockwaveMat1 = new THREE.MeshBasicMaterial({
      map: shockwaveTex,
      transparent: true,
      opacity: 0,

// --------------------------------

      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane1 = new THREE.Mesh(explosionPlaneGeo1, explosionPlaneMat1);
    explosionPlane1.position.set(0, 0, -200.0);
    explosionPlane1.name = 'explosion_video_plane_1';
    explosionPlane1.visible = false;
    scene.add(explosionPlane1);
 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();

    const coreGlowGeo = new THREE.PlaneGeometry(300, 300);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      map: radialGlowTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coreGlowMesh = new THREE.Mesh(coreGlowGeo, coreGlowMat);
    coreGlowMesh.position.set(0, 0, -199.5); // position slightly ahead
    coreGlowMesh.name = 'explosion_core_glow';
    coreGlowMesh.visible = false;
    scene.add(coreGlowMesh);

    const lensFlareGeo = new THREE.PlaneGeometry(900, 160); // extremely wide streak
    const lensFlareMat = new THREE.MeshBasicMaterial({
      map: horizontalFlareTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const lensFlareMesh = new THREE.Mesh(lensFlareGeo, lensFlareMat);
    lensFlareMesh.position.set(0, 0, -199.4); // further forward
    lensFlareMesh.name = 'explosion_lens_flare';
    lensFlareMesh.visible = false;
    scene.add(lensFlareMesh);

    // Dynamic 3D Shockwave Rings (Expanding plasma field boundaries)
    const shockwaveGeo = new THREE.PlaneGeometry(160, 160);
    const shockwaveMat1 = new THREE.MeshBasicMaterial({
      map: shockwaveTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const shockwave1 = new THREE.Mesh(shockwaveGeo, shockwaveMat1);
    shockwave1.position.set(0, 0, -199.2);
    shockwave1.name = 'explosion_shockwave_1';

// --------------------------------

 
    const explosionPlaneGeo2 = new THREE.PlaneGeometry(240, 240);
    const explosionPlaneMat2 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();

    const coreGlowGeo = new THREE.PlaneGeometry(300, 300);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      map: radialGlowTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coreGlowMesh = new THREE.Mesh(coreGlowGeo, coreGlowMat);
    coreGlowMesh.position.set(0, 0, -199.5); // position slightly ahead
    coreGlowMesh.name = 'explosion_core_glow';
    coreGlowMesh.visible = false;
    scene.add(coreGlowMesh);

    const lensFlareGeo = new THREE.PlaneGeometry(900, 160); // extremely wide streak
    const lensFlareMat = new THREE.MeshBasicMaterial({
      map: horizontalFlareTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const lensFlareMesh = new THREE.Mesh(lensFlareGeo, lensFlareMat);
    lensFlareMesh.position.set(0, 0, -199.4); // further forward
    lensFlareMesh.name = 'explosion_lens_flare';
    lensFlareMesh.visible = false;
    scene.add(lensFlareMesh);

    // Dynamic 3D Shockwave Rings (Expanding plasma field boundaries)
    const shockwaveGeo = new THREE.PlaneGeometry(160, 160);
    const shockwaveMat1 = new THREE.MeshBasicMaterial({
      map: shockwaveTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const shockwave1 = new THREE.Mesh(shockwaveGeo, shockwaveMat1);
    shockwave1.position.set(0, 0, -199.2);
    shockwave1.name = 'explosion_shockwave_1';
    shockwave1.visible = false;
    scene.add(shockwave1);

    const shockwaveMat2 = new THREE.MeshBasicMaterial({
      map: shockwaveTex,
      transparent: true,
      opacity: 0,
      color: 0xffaa44, // Golden plasma tint
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,

// --------------------------------

      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane2 = new THREE.Mesh(explosionPlaneGeo2, explosionPlaneMat2);
    explosionPlane2.position.set(0, 0, -198.0);
    explosionPlane2.rotation.z = Math.PI / 4; // rotated layer adds compound structural noise
    explosionPlane2.name = 'explosion_video_plane_2';
    explosionPlane2.visible = false;
    scene.add(explosionPlane2);

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();

    const coreGlowGeo = new THREE.PlaneGeometry(300, 300);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      map: radialGlowTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coreGlowMesh = new THREE.Mesh(coreGlowGeo, coreGlowMat);
    coreGlowMesh.position.set(0, 0, -199.5); // position slightly ahead
    coreGlowMesh.name = 'explosion_core_glow';
    coreGlowMesh.visible = false;
    scene.add(coreGlowMesh);

    const lensFlareGeo = new THREE.PlaneGeometry(900, 160); // extremely wide streak
    const lensFlareMat = new THREE.MeshBasicMaterial({
      map: horizontalFlareTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const lensFlareMesh = new THREE.Mesh(lensFlareGeo, lensFlareMat);
    lensFlareMesh.position.set(0, 0, -199.4); // further forward
    lensFlareMesh.name = 'explosion_lens_flare';
    lensFlareMesh.visible = false;
    scene.add(lensFlareMesh);

    // Dynamic 3D Shockwave Rings (Expanding plasma field boundaries)
    const shockwaveGeo = new THREE.PlaneGeometry(160, 160);
    const shockwaveMat1 = new THREE.MeshBasicMaterial({
      map: shockwaveTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const shockwave1 = new THREE.Mesh(shockwaveGeo, shockwaveMat1);
    shockwave1.position.set(0, 0, -199.2);
    shockwave1.name = 'explosion_shockwave_1';
    shockwave1.visible = false;
    scene.add(shockwave1);

    const shockwaveMat2 = new THREE.MeshBasicMaterial({
      map: shockwaveTex,
      transparent: true,
      opacity: 0,
      color: 0xffaa44, // Golden plasma tint
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const shockwave2 = new THREE.Mesh(shockwaveGeo, shockwaveMat2);
    shockwave2.position.set(0, 0, -198.8);
    shockwave2.rotation.z = Math.PI / 3;
    shockwave2.name = 'explosion_shockwave_2';
    shockwave2.visible = false;

// --------------------------------

    // Dynamic Central Fireball Layer 3 (positioned further forward, rotated 90 deg)
    const explosionPlaneGeo3 = new THREE.PlaneGeometry(220, 220);
    const explosionPlaneMat3 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane3 = new THREE.Mesh(explosionPlaneGeo3, explosionPlaneMat3);
    explosionPlane3.position.set(0, 0, -198.5);
    explosionPlane3.rotation.z = Math.PI / 2;
    explosionPlane3.name = 'explosion_video_plane_3';
    explosionPlane3.visible = false;
    scene.add(explosionPlane3);

    // Deep Background Turbulent Base Layer 4 (pushed further back, rotated -45 deg)
    const explosionPlaneGeo4 = new THREE.PlaneGeometry(180, 180);
    const explosionPlaneMat4 = new THREE.MeshBasicMaterial({
      map: videoTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const explosionPlane4 = new THREE.Mesh(explosionPlaneGeo4, explosionPlaneMat4);
    explosionPlane4.position.set(0, 0, -201.0);
    explosionPlane4.rotation.z = -Math.PI / 6;
    explosionPlane4.name = 'explosion_video_plane_4';
    explosionPlane4.visible = false;
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays
    const radialGlowTex = createFlareTexture('radial');
    const horizontalFlareTex = createFlareTexture('horizontal');

    const shockwaveTex = createShockwaveTexture();

    const coreGlowGeo = new THREE.PlaneGeometry(300, 300);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      map: radialGlowTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coreGlowMesh = new THREE.Mesh(coreGlowGeo, coreGlowMat);
    coreGlowMesh.position.set(0, 0, -199.5); // position slightly ahead
    coreGlowMesh.name = 'explosion_core_glow';
    coreGlowMesh.visible = false;
    scene.add(coreGlowMesh);

    const lensFlareGeo = new THREE.PlaneGeometry(900, 160); // extremely wide streak
    const lensFlareMat = new THREE.MeshBasicMaterial({
      map: horizontalFlareTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const lensFlareMesh = new THREE.Mesh(lensFlareGeo, lensFlareMat);
    lensFlareMesh.position.set(0, 0, -199.4); // further forward
    lensFlareMesh.name = 'explosion_lens_flare';
    lensFlareMesh.visible = false;
    scene.add(lensFlareMesh);

    // Dynamic 3D Shockwave Rings (Expanding plasma field boundaries)
    const shockwaveGeo = new THREE.PlaneGeometry(160, 160);
    const shockwaveMat1 = new THREE.MeshBasicMaterial({
      map: shockwaveTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const shockwave1 = new THREE.Mesh(shockwaveGeo, shockwaveMat1);
    shockwave1.position.set(0, 0, -199.2);
    shockwave1.name = 'explosion_shockwave_1';
    shockwave1.visible = false;
    scene.add(shockwave1);

    const shockwaveMat2 = new THREE.MeshBasicMaterial({
      map: shockwaveTex,
      transparent: true,
      opacity: 0,
      color: 0xffaa44, // Golden plasma tint
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const shockwave2 = new THREE.Mesh(shockwaveGeo, shockwaveMat2);
    shockwave2.position.set(0, 0, -198.8);
    shockwave2.rotation.z = Math.PI / 3;
    shockwave2.name = 'explosion_shockwave_2';
    shockwave2.visible = false;
    scene.add(shockwave2);

    // 2D. Vibrant Multi-layer Photorealistic Nebula Planes
    const nebulaTex1 = createNebulaTexture('violet');
    const nebulaTex2 = createNebulaTexture('orange');
    const nebulaTex3 = createNebulaTexture('cyan');

    const nebulaPlaneGeo1 = new THREE.PlaneGeometry(350, 350);
    const nebulaPlaneMat1 = new THREE.MeshBasicMaterial({
      map: nebulaTex1,

// --------------------------------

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
              logoZ = -200;
            }
            logoModelRef.current.position.z = logoZ;

            let s = logoScaleRef.current;
            if (isNaN(s) || !isFinite(s) || s < 0) {
              s = 0.001;
            }
            logoModelRef.current.scale.set(s, s, s);

            let heat = logoHeatRef.current;
            if (isNaN(heat) || !isFinite(heat)) {
              heat = 1.0;
            }
            heat = Math.max(0.0, Math.min(1.0, heat));

            logoModelRef.current.traverse((child) => {
              if (child instanceof THREE.Mesh && child.material) {
                const materials = Array.isArray(child.material) ? child.material : [child.material];
                materials.forEach((mat) => {
                  if (mat instanceof THREE.MeshStandardMaterial || mat instanceof THREE.MeshPhysicalMaterial) {
                    const baseColor = COOL_BASE_COLOR.clone().lerp(HOT_HEAT_COLOR, heat * 0.95);
                    mat.color.copy(baseColor);

                    // Drop emissive entirely when cooled to allow specular obsidian reflections to dominate
                    const emissiveColor = EMISSIVE_CYAN_COLOR.clone().lerp(EMISSIVE_WHITE_COLOR, heat);
                    mat.emissive.copy(emissiveColor);
                    mat.emissiveIntensity = heat * 50.0; 

                    mat.roughness = 0.02 + heat * 0.35;
                    mat.metalness = 0.98; // Solid metallic backplane chrome

                    if (mat instanceof THREE.MeshPhysicalMaterial) {
                      mat.clearcoat = 1.0;
                      mat.clearcoatRoughness = 0.01 + heat * 0.22;
                    }
                  }
                });
              }
            });
          }

          if (logoModelRef.current.visible) {
            logoModelRef.current.rotation.y += logoSpinSpeedRef.current * delta;

// --------------------------------

          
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
              logoZ = -200;
            }
            logoModelRef.current.position.z = logoZ;

            let s = logoScaleRef.current;
            if (isNaN(s) || !isFinite(s) || s < 0) {
              s = 0.001;
            }
            logoModelRef.current.scale.set(s, s, s);

            let heat = logoHeatRef.current;
            if (isNaN(heat) || !isFinite(heat)) {
              heat = 1.0;
            }
            heat = Math.max(0.0, Math.min(1.0, heat));

            logoModelRef.current.traverse((child) => {
              if (child instanceof THREE.Mesh && child.material) {
                const materials = Array.isArray(child.material) ? child.material : [child.material];
                materials.forEach((mat) => {
                  if (mat instanceof THREE.MeshStandardMaterial || mat instanceof THREE.MeshPhysicalMaterial) {
                    const baseColor = COOL_BASE_COLOR.clone().lerp(HOT_HEAT_COLOR, heat * 0.95);
                    mat.color.copy(baseColor);

                    // Drop emissive entirely when cooled to allow specular obsidian reflections to dominate
                    const emissiveColor = EMISSIVE_CYAN_COLOR.clone().lerp(EMISSIVE_WHITE_COLOR, heat);
                    mat.emissive.copy(emissiveColor);
                    mat.emissiveIntensity = heat * 50.0; 

                    mat.roughness = 0.02 + heat * 0.35;
                    mat.metalness = 0.98; // Solid metallic backplane chrome

                    if (mat instanceof THREE.MeshPhysicalMaterial) {
                      mat.clearcoat = 1.0;
                      mat.clearcoatRoughness = 0.01 + heat * 0.22;
                    }
                  }
                });
              }
            });
          }

          if (logoModelRef.current.visible) {
            logoModelRef.current.rotation.y += logoSpinSpeedRef.current * delta;
            logoModelRef.current.rotation.x = Math.sin(now * 0.0006) * 0.15; // subtle organic tilt nod

// --------------------------------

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
              logoZ = -200;
            }
            logoModelRef.current.position.z = logoZ;

            let s = logoScaleRef.current;
            if (isNaN(s) || !isFinite(s) || s < 0) {
              s = 0.001;
            }
            logoModelRef.current.scale.set(s, s, s);

            let heat = logoHeatRef.current;
            if (isNaN(heat) || !isFinite(heat)) {
              heat = 1.0;
            }
            heat = Math.max(0.0, Math.min(1.0, heat));

            logoModelRef.current.traverse((child) => {
              if (child instanceof THREE.Mesh && child.material) {
                const materials = Array.isArray(child.material) ? child.material : [child.material];
                materials.forEach((mat) => {
                  if (mat instanceof THREE.MeshStandardMaterial || mat instanceof THREE.MeshPhysicalMaterial) {
                    const baseColor = COOL_BASE_COLOR.clone().lerp(HOT_HEAT_COLOR, heat * 0.95);
                    mat.color.copy(baseColor);

                    // Drop emissive entirely when cooled to allow specular obsidian reflections to dominate
                    const emissiveColor = EMISSIVE_CYAN_COLOR.clone().lerp(EMISSIVE_WHITE_COLOR, heat);
                    mat.emissive.copy(emissiveColor);
                    mat.emissiveIntensity = heat * 50.0; 

                    mat.roughness = 0.02 + heat * 0.35;
                    mat.metalness = 0.98; // Solid metallic backplane chrome

                    if (mat instanceof THREE.MeshPhysicalMaterial) {
                      mat.clearcoat = 1.0;
                      mat.clearcoatRoughness = 0.01 + heat * 0.22;
                    }
                  }
                });
              }
            });
          }

          if (logoModelRef.current.visible) {
            logoModelRef.current.rotation.y += logoSpinSpeedRef.current * delta;
            logoModelRef.current.rotation.x = Math.sin(now * 0.0006) * 0.15; // subtle organic tilt nod
          }

// --------------------------------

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
              logoZ = -200;
            }
            logoModelRef.current.position.z = logoZ;

            let s = logoScaleRef.current;
            if (isNaN(s) || !isFinite(s) || s < 0) {
              s = 0.001;
            }
            logoModelRef.current.scale.set(s, s, s);

            let heat = logoHeatRef.current;
            if (isNaN(heat) || !isFinite(heat)) {
              heat = 1.0;
            }
            heat = Math.max(0.0, Math.min(1.0, heat));

            logoModelRef.current.traverse((child) => {
              if (child instanceof THREE.Mesh && child.material) {
                const materials = Array.isArray(child.material) ? child.material : [child.material];
                materials.forEach((mat) => {
                  if (mat instanceof THREE.MeshStandardMaterial || mat instanceof THREE.MeshPhysicalMaterial) {
                    const baseColor = COOL_BASE_COLOR.clone().lerp(HOT_HEAT_COLOR, heat * 0.95);
                    mat.color.copy(baseColor);

                    // Drop emissive entirely when cooled to allow specular obsidian reflections to dominate
                    const emissiveColor = EMISSIVE_CYAN_COLOR.clone().lerp(EMISSIVE_WHITE_COLOR, heat);
                    mat.emissive.copy(emissiveColor);
                    mat.emissiveIntensity = heat * 50.0; 

                    mat.roughness = 0.02 + heat * 0.35;
                    mat.metalness = 0.98; // Solid metallic backplane chrome

                    if (mat instanceof THREE.MeshPhysicalMaterial) {
                      mat.clearcoat = 1.0;
                      mat.clearcoatRoughness = 0.01 + heat * 0.22;
                    }
                  }
                });
              }
            });
          }

          if (logoModelRef.current.visible) {
            logoModelRef.current.rotation.y += logoSpinSpeedRef.current * delta;
            logoModelRef.current.rotation.x = Math.sin(now * 0.0006) * 0.15; // subtle organic tilt nod
          }
        }

// --------------------------------

          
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
              logoZ = -200;
            }
            logoModelRef.current.position.z = logoZ;

            let s = logoScaleRef.current;
            if (isNaN(s) || !isFinite(s) || s < 0) {
              s = 0.001;
            }
            logoModelRef.current.scale.set(s, s, s);

            let heat = logoHeatRef.current;
            if (isNaN(heat) || !isFinite(heat)) {
              heat = 1.0;
            }
            heat = Math.max(0.0, Math.min(1.0, heat));

            logoModelRef.current.traverse((child) => {
              if (child instanceof THREE.Mesh && child.material) {
                const materials = Array.isArray(child.material) ? child.material : [child.material];
                materials.forEach((mat) => {
                  if (mat instanceof THREE.MeshStandardMaterial || mat instanceof THREE.MeshPhysicalMaterial) {
                    const baseColor = COOL_BASE_COLOR.clone().lerp(HOT_HEAT_COLOR, heat * 0.95);
                    mat.color.copy(baseColor);

                    // Drop emissive entirely when cooled to allow specular obsidian reflections to dominate
                    const emissiveColor = EMISSIVE_CYAN_COLOR.clone().lerp(EMISSIVE_WHITE_COLOR, heat);
                    mat.emissive.copy(emissiveColor);
                    mat.emissiveIntensity = heat * 50.0; 

                    mat.roughness = 0.02 + heat * 0.35;
                    mat.metalness = 0.98; // Solid metallic backplane chrome

                    if (mat instanceof THREE.MeshPhysicalMaterial) {
                      mat.clearcoat = 1.0;
                      mat.clearcoatRoughness = 0.01 + heat * 0.22;
                    }
                  }
                });
              }
            });
          }

          if (logoModelRef.current.visible) {
            logoModelRef.current.rotation.y += logoSpinSpeedRef.current * delta;
            logoModelRef.current.rotation.x = Math.sin(now * 0.0006) * 0.15; // subtle organic tilt nod
          }
        }


// --------------------------------

    // Begin Loop
    animate();

    return () => {
      isMounted = false;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      
      // Clean up warp lines
      if (warpLinesRef.current) {
        if (warpLinesRef.current.geometry) warpLinesRef.current.geometry.dispose();
        if (warpLinesRef.current.material) {
          const mats = Array.isArray(warpLinesRef.current.material) ? warpLinesRef.current.material : [warpLinesRef.current.material];
          mats.forEach((m) => m.dispose());
        }
      }
      
      // Clean up explosion sparks
      if (explosionSparksRef.current) {
        scene.remove(explosionSparksRef.current);
        explosionSparksRef.current.geometry.dispose();
        if (explosionSparksRef.current.material) {
          const mats = Array.isArray(explosionSparksRef.current.material) ? explosionSparksRef.current.material : [explosionSparksRef.current.material];
          mats.forEach((m) => m.dispose());
        }
      }

      // Dispose video texture and stop video element to save RAM/CPU and prevent memory leak
      if (videoTextureRef.current) {
        videoTextureRef.current.dispose();
      }
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.src = "";
        videoRef.current.load();
      }
      
      // Dispose individual asteroid geometries, materials, and textures to prevent memory leaks
      asteroidsList.forEach((rock) => {
        if (rock.geometry) {
          rock.geometry.dispose();
        }
        if (rock.material) {
          const mats = Array.isArray(rock.material) ? rock.material : [rock.material];
          mats.forEach((mat: any) => {
            if (mat.map) mat.map.dispose();
            if (mat.bumpMap) mat.bumpMap.dispose();
            mat.dispose();
          });
        }
      });

      // Clear the static mapCache to rebuild fresh safe textures on next mount
      mapCache.clear();
    };
  }, []);

  // COORDINATE AND RUN THE CINEMATIC TIMELINE ON INIT STATE
  useEffect(() => {
    if (phase !== 'INIT' || !cameraRef.current || !explosionLightRef.current) return;

    addTelemetryLog('MISSION STATUS: INITIATING KINETIC FLIGHT VECTOR CALCULATIONS');
    setSkipTimerVisible(true);

    const camera = cameraRef.current;
    const scene = sceneRef.current;

    // Initialize properties whenever INIT phase begins
    logoScaleRef.current = 0.001;
    logoHeatRef.current = 1.0;
    logoZRef.current = -200;

    // Calculate dynamic, responsive closest camera Z based on actual model width and aspect with 10 units of left/right padding
    let rawWidth = logoWidthRef.current;
    if (isNaN(rawWidth) || !isFinite(rawWidth) || rawWidth <= 0) {
      rawWidth = 5.0;
    }
    const finalLogoWidth = rawWidth * 0.28;             // Logo final scale is 28.0 (wrapper scale is 0.01 * 28.0 = 0.28)
    const requiredWidth = finalLogoWidth + 20;          // 10 units on left side, 10 units on right side
    
    let aspect = camera.aspect;
    if (isNaN(aspect) || !isFinite(aspect) || aspect <= 0) {
      aspect = (window.innerWidth && window.innerHeight) ? (window.innerWidth / window.innerHeight) : 1.777;
    }
    if (isNaN(aspect) || !isFinite(aspect) || aspect <= 0) {
      aspect = 1.777;
    }
    
    const fovRad = (34 * Math.PI) / 360;                // Camera fov is 34 degrees at its closest
    const divisor = 2 * aspect * Math.tan(fovRad);
    let requiredDistance = 35;
    if (divisor > 0) {
      requiredDistance = requiredWidth / divisor;
    }
    if (isNaN(requiredDistance) || !isFinite(requiredDistance)) {
      requiredDistance = 35;
    }
    const closestCameraZ = -200 + Math.max(15, requiredDistance);
    
    // Clamp closest Z to ensure it never clips inside or sits way too far out of alignment
    let clampedCameraZ = Math.min(-115, Math.max(-190, closestCameraZ));
    if (isNaN(clampedCameraZ) || !isFinite(clampedCameraZ)) {
      clampedCameraZ = -145; // ultra-safe default
    }

    // Reset components to start
    camera.position.set(0, 0.4, 14);

// --------------------------------

    animate();

    return () => {
      isMounted = false;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      
      // Clean up warp lines
      if (warpLinesRef.current) {
        if (warpLinesRef.current.geometry) warpLinesRef.current.geometry.dispose();
        if (warpLinesRef.current.material) {
          const mats = Array.isArray(warpLinesRef.current.material) ? warpLinesRef.current.material : [warpLinesRef.current.material];
          mats.forEach((m) => m.dispose());
        }
      }
      
      // Clean up explosion sparks
      if (explosionSparksRef.current) {
        scene.remove(explosionSparksRef.current);
        explosionSparksRef.current.geometry.dispose();
        if (explosionSparksRef.current.material) {
          const mats = Array.isArray(explosionSparksRef.current.material) ? explosionSparksRef.current.material : [explosionSparksRef.current.material];
          mats.forEach((m) => m.dispose());
        }
      }

      // Dispose video texture and stop video element to save RAM/CPU and prevent memory leak
      if (videoTextureRef.current) {
        videoTextureRef.current.dispose();
      }
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.src = "";
        videoRef.current.load();
      }
      
      // Dispose individual asteroid geometries, materials, and textures to prevent memory leaks
      asteroidsList.forEach((rock) => {
        if (rock.geometry) {
          rock.geometry.dispose();
        }
        if (rock.material) {
          const mats = Array.isArray(rock.material) ? rock.material : [rock.material];
          mats.forEach((mat: any) => {
            if (mat.map) mat.map.dispose();
            if (mat.bumpMap) mat.bumpMap.dispose();
            mat.dispose();
          });
        }
      });

      // Clear the static mapCache to rebuild fresh safe textures on next mount
      mapCache.clear();
    };
  }, []);

  // COORDINATE AND RUN THE CINEMATIC TIMELINE ON INIT STATE
  useEffect(() => {
    if (phase !== 'INIT' || !cameraRef.current || !explosionLightRef.current) return;

    addTelemetryLog('MISSION STATUS: INITIATING KINETIC FLIGHT VECTOR CALCULATIONS');
    setSkipTimerVisible(true);

    const camera = cameraRef.current;
    const scene = sceneRef.current;

    // Initialize properties whenever INIT phase begins
    logoScaleRef.current = 0.001;
    logoHeatRef.current = 1.0;
    logoZRef.current = -200;

    // Calculate dynamic, responsive closest camera Z based on actual model width and aspect with 10 units of left/right padding
    let rawWidth = logoWidthRef.current;
    if (isNaN(rawWidth) || !isFinite(rawWidth) || rawWidth <= 0) {
      rawWidth = 5.0;
    }
    const finalLogoWidth = rawWidth * 0.28;             // Logo final scale is 28.0 (wrapper scale is 0.01 * 28.0 = 0.28)
    const requiredWidth = finalLogoWidth + 20;          // 10 units on left side, 10 units on right side
    
    let aspect = camera.aspect;
    if (isNaN(aspect) || !isFinite(aspect) || aspect <= 0) {
      aspect = (window.innerWidth && window.innerHeight) ? (window.innerWidth / window.innerHeight) : 1.777;
    }
    if (isNaN(aspect) || !isFinite(aspect) || aspect <= 0) {
      aspect = 1.777;
    }
    
    const fovRad = (34 * Math.PI) / 360;                // Camera fov is 34 degrees at its closest
    const divisor = 2 * aspect * Math.tan(fovRad);
    let requiredDistance = 35;
    if (divisor > 0) {
      requiredDistance = requiredWidth / divisor;
    }
    if (isNaN(requiredDistance) || !isFinite(requiredDistance)) {
      requiredDistance = 35;
    }
    const closestCameraZ = -200 + Math.max(15, requiredDistance);
    
    // Clamp closest Z to ensure it never clips inside or sits way too far out of alignment
    let clampedCameraZ = Math.min(-115, Math.max(-190, closestCameraZ));
    if (isNaN(clampedCameraZ) || !isFinite(clampedCameraZ)) {
      clampedCameraZ = -145; // ultra-safe default
    }

    // Reset components to start
    camera.position.set(0, 0.4, 14);
    camera.fov = 60;

// --------------------------------


    return () => {
      isMounted = false;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      
      // Clean up warp lines
      if (warpLinesRef.current) {
        if (warpLinesRef.current.geometry) warpLinesRef.current.geometry.dispose();
        if (warpLinesRef.current.material) {
          const mats = Array.isArray(warpLinesRef.current.material) ? warpLinesRef.current.material : [warpLinesRef.current.material];
          mats.forEach((m) => m.dispose());
        }
      }
      
      // Clean up explosion sparks
      if (explosionSparksRef.current) {
        scene.remove(explosionSparksRef.current);
        explosionSparksRef.current.geometry.dispose();
        if (explosionSparksRef.current.material) {
          const mats = Array.isArray(explosionSparksRef.current.material) ? explosionSparksRef.current.material : [explosionSparksRef.current.material];
          mats.forEach((m) => m.dispose());
        }
      }

      // Dispose video texture and stop video element to save RAM/CPU and prevent memory leak
      if (videoTextureRef.current) {
        videoTextureRef.current.dispose();
      }
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.src = "";
        videoRef.current.load();
      }
      
      // Dispose individual asteroid geometries, materials, and textures to prevent memory leaks
      asteroidsList.forEach((rock) => {
        if (rock.geometry) {
          rock.geometry.dispose();
        }
        if (rock.material) {
          const mats = Array.isArray(rock.material) ? rock.material : [rock.material];
          mats.forEach((mat: any) => {
            if (mat.map) mat.map.dispose();
            if (mat.bumpMap) mat.bumpMap.dispose();
            mat.dispose();
          });
        }
      });

      // Clear the static mapCache to rebuild fresh safe textures on next mount
      mapCache.clear();
    };
  }, []);

  // COORDINATE AND RUN THE CINEMATIC TIMELINE ON INIT STATE
  useEffect(() => {
    if (phase !== 'INIT' || !cameraRef.current || !explosionLightRef.current) return;

    addTelemetryLog('MISSION STATUS: INITIATING KINETIC FLIGHT VECTOR CALCULATIONS');
    setSkipTimerVisible(true);

    const camera = cameraRef.current;
    const scene = sceneRef.current;

    // Initialize properties whenever INIT phase begins
    logoScaleRef.current = 0.001;
    logoHeatRef.current = 1.0;
    logoZRef.current = -200;

    // Calculate dynamic, responsive closest camera Z based on actual model width and aspect with 10 units of left/right padding
    let rawWidth = logoWidthRef.current;
    if (isNaN(rawWidth) || !isFinite(rawWidth) || rawWidth <= 0) {
      rawWidth = 5.0;
    }
    const finalLogoWidth = rawWidth * 0.28;             // Logo final scale is 28.0 (wrapper scale is 0.01 * 28.0 = 0.28)
    const requiredWidth = finalLogoWidth + 20;          // 10 units on left side, 10 units on right side
    
    let aspect = camera.aspect;
    if (isNaN(aspect) || !isFinite(aspect) || aspect <= 0) {
      aspect = (window.innerWidth && window.innerHeight) ? (window.innerWidth / window.innerHeight) : 1.777;
    }
    if (isNaN(aspect) || !isFinite(aspect) || aspect <= 0) {
      aspect = 1.777;
    }
    
    const fovRad = (34 * Math.PI) / 360;                // Camera fov is 34 degrees at its closest
    const divisor = 2 * aspect * Math.tan(fovRad);
    let requiredDistance = 35;
    if (divisor > 0) {
      requiredDistance = requiredWidth / divisor;
    }
    if (isNaN(requiredDistance) || !isFinite(requiredDistance)) {
      requiredDistance = 35;
    }
    const closestCameraZ = -200 + Math.max(15, requiredDistance);
    
    // Clamp closest Z to ensure it never clips inside or sits way too far out of alignment
    let clampedCameraZ = Math.min(-115, Math.max(-190, closestCameraZ));
    if (isNaN(clampedCameraZ) || !isFinite(clampedCameraZ)) {
      clampedCameraZ = -145; // ultra-safe default
    }

    // Reset components to start
    camera.position.set(0, 0.4, 14);
    camera.fov = 60;
    camera.updateProjectionMatrix();

// --------------------------------

      isMounted = false;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      
      // Clean up warp lines
      if (warpLinesRef.current) {
        if (warpLinesRef.current.geometry) warpLinesRef.current.geometry.dispose();
        if (warpLinesRef.current.material) {
          const mats = Array.isArray(warpLinesRef.current.material) ? warpLinesRef.current.material : [warpLinesRef.current.material];
          mats.forEach((m) => m.dispose());
        }
      }
      
      // Clean up explosion sparks
      if (explosionSparksRef.current) {
        scene.remove(explosionSparksRef.current);
        explosionSparksRef.current.geometry.dispose();
        if (explosionSparksRef.current.material) {
          const mats = Array.isArray(explosionSparksRef.current.material) ? explosionSparksRef.current.material : [explosionSparksRef.current.material];
          mats.forEach((m) => m.dispose());
        }
      }

      // Dispose video texture and stop video element to save RAM/CPU and prevent memory leak
      if (videoTextureRef.current) {
        videoTextureRef.current.dispose();
      }
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.src = "";
        videoRef.current.load();
      }
      
      // Dispose individual asteroid geometries, materials, and textures to prevent memory leaks
      asteroidsList.forEach((rock) => {
        if (rock.geometry) {
          rock.geometry.dispose();
        }
        if (rock.material) {
          const mats = Array.isArray(rock.material) ? rock.material : [rock.material];
          mats.forEach((mat: any) => {
            if (mat.map) mat.map.dispose();
            if (mat.bumpMap) mat.bumpMap.dispose();
            mat.dispose();
          });
        }
      });

      // Clear the static mapCache to rebuild fresh safe textures on next mount
      mapCache.clear();
    };
  }, []);

  // COORDINATE AND RUN THE CINEMATIC TIMELINE ON INIT STATE
  useEffect(() => {
    if (phase !== 'INIT' || !cameraRef.current || !explosionLightRef.current) return;

    addTelemetryLog('MISSION STATUS: INITIATING KINETIC FLIGHT VECTOR CALCULATIONS');
    setSkipTimerVisible(true);

    const camera = cameraRef.current;
    const scene = sceneRef.current;

    // Initialize properties whenever INIT phase begins
    logoScaleRef.current = 0.001;
    logoHeatRef.current = 1.0;
    logoZRef.current = -200;

    // Calculate dynamic, responsive closest camera Z based on actual model width and aspect with 10 units of left/right padding
    let rawWidth = logoWidthRef.current;
    if (isNaN(rawWidth) || !isFinite(rawWidth) || rawWidth <= 0) {
      rawWidth = 5.0;
    }
    const finalLogoWidth = rawWidth * 0.28;             // Logo final scale is 28.0 (wrapper scale is 0.01 * 28.0 = 0.28)
    const requiredWidth = finalLogoWidth + 20;          // 10 units on left side, 10 units on right side
    
    let aspect = camera.aspect;
    if (isNaN(aspect) || !isFinite(aspect) || aspect <= 0) {
      aspect = (window.innerWidth && window.innerHeight) ? (window.innerWidth / window.innerHeight) : 1.777;
    }
    if (isNaN(aspect) || !isFinite(aspect) || aspect <= 0) {
      aspect = 1.777;
    }
    
    const fovRad = (34 * Math.PI) / 360;                // Camera fov is 34 degrees at its closest
    const divisor = 2 * aspect * Math.tan(fovRad);
    let requiredDistance = 35;
    if (divisor > 0) {
      requiredDistance = requiredWidth / divisor;
    }
    if (isNaN(requiredDistance) || !isFinite(requiredDistance)) {
      requiredDistance = 35;
    }
    const closestCameraZ = -200 + Math.max(15, requiredDistance);
    
    // Clamp closest Z to ensure it never clips inside or sits way too far out of alignment
    let clampedCameraZ = Math.min(-115, Math.max(-190, closestCameraZ));
    if (isNaN(clampedCameraZ) || !isFinite(clampedCameraZ)) {
      clampedCameraZ = -145; // ultra-safe default
    }

    // Reset components to start
    camera.position.set(0, 0.4, 14);
    camera.fov = 60;
    camera.updateProjectionMatrix();

    if (logoModelRef.current) {

// --------------------------------

      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      
      // Clean up warp lines
      if (warpLinesRef.current) {
        if (warpLinesRef.current.geometry) warpLinesRef.current.geometry.dispose();
        if (warpLinesRef.current.material) {
          const mats = Array.isArray(warpLinesRef.current.material) ? warpLinesRef.current.material : [warpLinesRef.current.material];
          mats.forEach((m) => m.dispose());
        }
      }
      
      // Clean up explosion sparks
      if (explosionSparksRef.current) {
        scene.remove(explosionSparksRef.current);
        explosionSparksRef.current.geometry.dispose();
        if (explosionSparksRef.current.material) {
          const mats = Array.isArray(explosionSparksRef.current.material) ? explosionSparksRef.current.material : [explosionSparksRef.current.material];
          mats.forEach((m) => m.dispose());
        }
      }

      // Dispose video texture and stop video element to save RAM/CPU and prevent memory leak
      if (videoTextureRef.current) {
        videoTextureRef.current.dispose();
      }
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.src = "";
        videoRef.current.load();
      }
      
      // Dispose individual asteroid geometries, materials, and textures to prevent memory leaks
      asteroidsList.forEach((rock) => {
        if (rock.geometry) {
          rock.geometry.dispose();
        }
        if (rock.material) {
          const mats = Array.isArray(rock.material) ? rock.material : [rock.material];
          mats.forEach((mat: any) => {
            if (mat.map) mat.map.dispose();
            if (mat.bumpMap) mat.bumpMap.dispose();
            mat.dispose();
          });
        }
      });

      // Clear the static mapCache to rebuild fresh safe textures on next mount
      mapCache.clear();
    };
  }, []);

  // COORDINATE AND RUN THE CINEMATIC TIMELINE ON INIT STATE
  useEffect(() => {
    if (phase !== 'INIT' || !cameraRef.current || !explosionLightRef.current) return;

    addTelemetryLog('MISSION STATUS: INITIATING KINETIC FLIGHT VECTOR CALCULATIONS');
    setSkipTimerVisible(true);

    const camera = cameraRef.current;
    const scene = sceneRef.current;

    // Initialize properties whenever INIT phase begins
    logoScaleRef.current = 0.001;
    logoHeatRef.current = 1.0;
    logoZRef.current = -200;

    // Calculate dynamic, responsive closest camera Z based on actual model width and aspect with 10 units of left/right padding
    let rawWidth = logoWidthRef.current;
    if (isNaN(rawWidth) || !isFinite(rawWidth) || rawWidth <= 0) {
      rawWidth = 5.0;
    }
    const finalLogoWidth = rawWidth * 0.28;             // Logo final scale is 28.0 (wrapper scale is 0.01 * 28.0 = 0.28)
    const requiredWidth = finalLogoWidth + 20;          // 10 units on left side, 10 units on right side
    
    let aspect = camera.aspect;
    if (isNaN(aspect) || !isFinite(aspect) || aspect <= 0) {
      aspect = (window.innerWidth && window.innerHeight) ? (window.innerWidth / window.innerHeight) : 1.777;
    }
    if (isNaN(aspect) || !isFinite(aspect) || aspect <= 0) {
      aspect = 1.777;
    }
    
    const fovRad = (34 * Math.PI) / 360;                // Camera fov is 34 degrees at its closest
    const divisor = 2 * aspect * Math.tan(fovRad);
    let requiredDistance = 35;
    if (divisor > 0) {
      requiredDistance = requiredWidth / divisor;
    }
    if (isNaN(requiredDistance) || !isFinite(requiredDistance)) {
      requiredDistance = 35;
    }
    const closestCameraZ = -200 + Math.max(15, requiredDistance);
    
    // Clamp closest Z to ensure it never clips inside or sits way too far out of alignment
    let clampedCameraZ = Math.min(-115, Math.max(-190, closestCameraZ));
    if (isNaN(clampedCameraZ) || !isFinite(clampedCameraZ)) {
      clampedCameraZ = -145; // ultra-safe default
    }

    // Reset components to start
    camera.position.set(0, 0.4, 14);
    camera.fov = 60;
    camera.updateProjectionMatrix();

    if (logoModelRef.current) {
      logoModelRef.current.scale.set(0.001, 0.001, 0.001);

// --------------------------------

      resizeObserver.disconnect();
      renderer.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      
      // Clean up warp lines
      if (warpLinesRef.current) {
        if (warpLinesRef.current.geometry) warpLinesRef.current.geometry.dispose();
        if (warpLinesRef.current.material) {
          const mats = Array.isArray(warpLinesRef.current.material) ? warpLinesRef.current.material : [warpLinesRef.current.material];
          mats.forEach((m) => m.dispose());
        }
      }
      
      // Clean up explosion sparks
      if (explosionSparksRef.current) {
        scene.remove(explosionSparksRef.current);
        explosionSparksRef.current.geometry.dispose();
        if (explosionSparksRef.current.material) {
          const mats = Array.isArray(explosionSparksRef.current.material) ? explosionSparksRef.current.material : [explosionSparksRef.current.material];
          mats.forEach((m) => m.dispose());
        }
      }

      // Dispose video texture and stop video element to save RAM/CPU and prevent memory leak
      if (videoTextureRef.current) {
        videoTextureRef.current.dispose();
      }
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.src = "";
        videoRef.current.load();
      }
      
      // Dispose individual asteroid geometries, materials, and textures to prevent memory leaks
      asteroidsList.forEach((rock) => {
        if (rock.geometry) {
          rock.geometry.dispose();
        }
        if (rock.material) {
          const mats = Array.isArray(rock.material) ? rock.material : [rock.material];
          mats.forEach((mat: any) => {
            if (mat.map) mat.map.dispose();
            if (mat.bumpMap) mat.bumpMap.dispose();
            mat.dispose();
          });
        }
      });

      // Clear the static mapCache to rebuild fresh safe textures on next mount
      mapCache.clear();
    };
  }, []);

  // COORDINATE AND RUN THE CINEMATIC TIMELINE ON INIT STATE
  useEffect(() => {
    if (phase !== 'INIT' || !cameraRef.current || !explosionLightRef.current) return;

    addTelemetryLog('MISSION STATUS: INITIATING KINETIC FLIGHT VECTOR CALCULATIONS');
    setSkipTimerVisible(true);

    const camera = cameraRef.current;
    const scene = sceneRef.current;

    // Initialize properties whenever INIT phase begins
    logoScaleRef.current = 0.001;
    logoHeatRef.current = 1.0;
    logoZRef.current = -200;

    // Calculate dynamic, responsive closest camera Z based on actual model width and aspect with 10 units of left/right padding
    let rawWidth = logoWidthRef.current;
    if (isNaN(rawWidth) || !isFinite(rawWidth) || rawWidth <= 0) {
      rawWidth = 5.0;
    }
    const finalLogoWidth = rawWidth * 0.28;             // Logo final scale is 28.0 (wrapper scale is 0.01 * 28.0 = 0.28)
    const requiredWidth = finalLogoWidth + 20;          // 10 units on left side, 10 units on right side
    
    let aspect = camera.aspect;
    if (isNaN(aspect) || !isFinite(aspect) || aspect <= 0) {
      aspect = (window.innerWidth && window.innerHeight) ? (window.innerWidth / window.innerHeight) : 1.777;
    }
    if (isNaN(aspect) || !isFinite(aspect) || aspect <= 0) {
      aspect = 1.777;
    }
    
    const fovRad = (34 * Math.PI) / 360;                // Camera fov is 34 degrees at its closest
    const divisor = 2 * aspect * Math.tan(fovRad);
    let requiredDistance = 35;
    if (divisor > 0) {
      requiredDistance = requiredWidth / divisor;
    }
    if (isNaN(requiredDistance) || !isFinite(requiredDistance)) {
      requiredDistance = 35;
    }
    const closestCameraZ = -200 + Math.max(15, requiredDistance);
    
    // Clamp closest Z to ensure it never clips inside or sits way too far out of alignment
    let clampedCameraZ = Math.min(-115, Math.max(-190, closestCameraZ));
    if (isNaN(clampedCameraZ) || !isFinite(clampedCameraZ)) {
      clampedCameraZ = -145; // ultra-safe default
    }

    // Reset components to start
    camera.position.set(0, 0.4, 14);
    camera.fov = 60;
    camera.updateProjectionMatrix();

    if (logoModelRef.current) {
      logoModelRef.current.scale.set(0.001, 0.001, 0.001);
      logoModelRef.current.visible = false;

// --------------------------------

      renderer.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      
      // Clean up warp lines
      if (warpLinesRef.current) {
        if (warpLinesRef.current.geometry) warpLinesRef.current.geometry.dispose();
        if (warpLinesRef.current.material) {
          const mats = Array.isArray(warpLinesRef.current.material) ? warpLinesRef.current.material : [warpLinesRef.current.material];
          mats.forEach((m) => m.dispose());
        }
      }
      
      // Clean up explosion sparks
      if (explosionSparksRef.current) {
        scene.remove(explosionSparksRef.current);
        explosionSparksRef.current.geometry.dispose();
        if (explosionSparksRef.current.material) {
          const mats = Array.isArray(explosionSparksRef.current.material) ? explosionSparksRef.current.material : [explosionSparksRef.current.material];
          mats.forEach((m) => m.dispose());
        }
      }

      // Dispose video texture and stop video element to save RAM/CPU and prevent memory leak
      if (videoTextureRef.current) {
        videoTextureRef.current.dispose();
      }
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.src = "";
        videoRef.current.load();
      }
      
      // Dispose individual asteroid geometries, materials, and textures to prevent memory leaks
      asteroidsList.forEach((rock) => {
        if (rock.geometry) {
          rock.geometry.dispose();
        }
        if (rock.material) {
          const mats = Array.isArray(rock.material) ? rock.material : [rock.material];
          mats.forEach((mat: any) => {
            if (mat.map) mat.map.dispose();
            if (mat.bumpMap) mat.bumpMap.dispose();
            mat.dispose();
          });
        }
      });

      // Clear the static mapCache to rebuild fresh safe textures on next mount
      mapCache.clear();
    };
  }, []);

  // COORDINATE AND RUN THE CINEMATIC TIMELINE ON INIT STATE
  useEffect(() => {
    if (phase !== 'INIT' || !cameraRef.current || !explosionLightRef.current) return;

    addTelemetryLog('MISSION STATUS: INITIATING KINETIC FLIGHT VECTOR CALCULATIONS');
    setSkipTimerVisible(true);

    const camera = cameraRef.current;
    const scene = sceneRef.current;

    // Initialize properties whenever INIT phase begins
    logoScaleRef.current = 0.001;
    logoHeatRef.current = 1.0;
    logoZRef.current = -200;

    // Calculate dynamic, responsive closest camera Z based on actual model width and aspect with 10 units of left/right padding
    let rawWidth = logoWidthRef.current;
    if (isNaN(rawWidth) || !isFinite(rawWidth) || rawWidth <= 0) {
      rawWidth = 5.0;
    }
    const finalLogoWidth = rawWidth * 0.28;             // Logo final scale is 28.0 (wrapper scale is 0.01 * 28.0 = 0.28)
    const requiredWidth = finalLogoWidth + 20;          // 10 units on left side, 10 units on right side
    
    let aspect = camera.aspect;
    if (isNaN(aspect) || !isFinite(aspect) || aspect <= 0) {
      aspect = (window.innerWidth && window.innerHeight) ? (window.innerWidth / window.innerHeight) : 1.777;
    }
    if (isNaN(aspect) || !isFinite(aspect) || aspect <= 0) {
      aspect = 1.777;
    }
    
    const fovRad = (34 * Math.PI) / 360;                // Camera fov is 34 degrees at its closest
    const divisor = 2 * aspect * Math.tan(fovRad);
    let requiredDistance = 35;
    if (divisor > 0) {
      requiredDistance = requiredWidth / divisor;
    }
    if (isNaN(requiredDistance) || !isFinite(requiredDistance)) {
      requiredDistance = 35;
    }
    const closestCameraZ = -200 + Math.max(15, requiredDistance);
    
    // Clamp closest Z to ensure it never clips inside or sits way too far out of alignment
    let clampedCameraZ = Math.min(-115, Math.max(-190, closestCameraZ));
    if (isNaN(clampedCameraZ) || !isFinite(clampedCameraZ)) {
      clampedCameraZ = -145; // ultra-safe default
    }

    // Reset components to start
    camera.position.set(0, 0.4, 14);
    camera.fov = 60;
    camera.updateProjectionMatrix();

    if (logoModelRef.current) {
      logoModelRef.current.scale.set(0.001, 0.001, 0.001);
      logoModelRef.current.visible = false;
    }

// --------------------------------

    cinematicTimelineRef.current = tl;

    // TIMELINE CONFIGURATION:

    // 0-7s: Camera Approach slowly flying
    tl.to(camera.position, {
      z: 7,
      y: 0.1,
      duration: 7,
      ease: 'sine.inOut',
    }, 0);

    // Subtle camera sway (sine wave)
    tl.to(camera.position, {
      x: 0.25,
      duration: 3.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: 1, // repeats once to hit t = 7s
    }, 0);

    // 7.0s: SUPERNOVA EXPLOSION, PHOTOREALISTIC VIDEO BACKGROUND PLANE PLAYBACK
    tl.call(() => {
      // 1. Shake HUD screen violently! - DISABLED ("Don't shake screen")
      triggerScreenShake(0);

      // 2. Play explosion pulse & audio cues!
      playWarpWhoosh();
      addTelemetryLog('ALERT_SUPERNOVA: HUGE COSMIC BIG BANG DETECTED AT VECTOR Z:-200!');
      
      // 3. Play and trigger photorealistic background video planes (saves RAM and CPU!)
      if (scene) {
        // Spawn 3200+ hyper-glowing photorealistic stellar sparks points
        const sparkCount = 3200;
        const sparkPositions = new Float32Array(sparkCount * 3);
        const sparkColors = new Float32Array(sparkCount * 3);
        const sparkVelocities: THREE.Vector3[] = [];

        for (let i = 0; i < sparkCount; i++) {
          // Centered at -200 (explosion epicenter)
          sparkPositions[i * 3] = (Math.random() - 0.5) * 8;
          sparkPositions[i * 3 + 1] = (Math.random() - 0.5) * 8;
          sparkPositions[i * 3 + 2] = -200 + (Math.random() - 0.5) * 8;

          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos((Math.random() * 2) - 1);
          // Blazing velocity ejections!
          const speed = 15.0 + Math.random() * 125.0;
          
          sparkVelocities.push(new THREE.Vector3(
            Math.sin(phi) * Math.cos(theta) * speed,
            Math.sin(phi) * Math.sin(theta) * speed,
            Math.cos(phi) * speed
          ));

          const rand = Math.random();
          if (rand > 0.4) {
            // White-hot/copper fire
            sparkColors[i * 3] = 1.0;
            sparkColors[i * 3 + 1] = 0.55 + Math.random() * 0.45;
            sparkColors[i * 3 + 2] = 0.1 + Math.random() * 0.35;
          } else if (rand > 0.12) {
            // Hot neon yellow-orange flare
            sparkColors[i * 3] = 1.0;
            sparkColors[i * 3 + 1] = 0.82;
            sparkColors[i * 3 + 2] = 0.15;
          } else {
            // High energy cyan/electric plasma sparks
            sparkColors[i * 3] = 0.1;
            sparkColors[i * 3 + 1] = 0.85 + Math.random() * 0.15;
            sparkColors[i * 3 + 2] = 1.0;
          }
        }

        const sparkGeom = new THREE.BufferGeometry();
        sparkGeom.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
        sparkGeom.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));

        const sparkMat = new THREE.PointsMaterial({
          size: 3.5,
          map: createSparkTexture(),
          transparent: true,
          opacity: 1.0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          vertexColors: true
        });

        const sparks = new THREE.Points(sparkGeom, sparkMat);
        sparks.name = 'explosion_sparks';
        scene.add(sparks);
        explosionSparksRef.current = sparks;
        (sparks as any).userData = {
          velocities: sparkVelocities,
          age: 0,
          maxAge: 7.2
        };
        const vPlane1 = scene.getObjectByName('explosion_video_plane_1') as THREE.Mesh;
        const vPlane2 = scene.getObjectByName('explosion_video_plane_2') as THREE.Mesh;
        const coreGlow = scene.getObjectByName('explosion_core_glow') as THREE.Mesh;
        const lensFlare = scene.getObjectByName('explosion_lens_flare') as THREE.Mesh;
        const shockwave1 = scene.getObjectByName('explosion_shockwave_1') as THREE.Mesh;
        const shockwave2 = scene.getObjectByName('explosion_shockwave_2') as THREE.Mesh;

        // Animate the expanding kinetic shockwaves
        if (shockwave1 && shockwave1.material instanceof THREE.MeshBasicMaterial) {
          const mat = shockwave1.material;
          shockwave1.scale.set(0.1, 0.1, 1.0);
          mat.opacity = 1.0;
          shockwave1.visible = true;

// --------------------------------

            // High energy cyan/electric plasma sparks
            sparkColors[i * 3] = 0.1;
            sparkColors[i * 3 + 1] = 0.85 + Math.random() * 0.15;
            sparkColors[i * 3 + 2] = 1.0;
          }
        }

        const sparkGeom = new THREE.BufferGeometry();
        sparkGeom.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
        sparkGeom.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));

        const sparkMat = new THREE.PointsMaterial({
          size: 3.5,
          map: createSparkTexture(),
          transparent: true,
          opacity: 1.0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          vertexColors: true
        });

        const sparks = new THREE.Points(sparkGeom, sparkMat);
        sparks.name = 'explosion_sparks';
        scene.add(sparks);
        explosionSparksRef.current = sparks;
        (sparks as any).userData = {
          velocities: sparkVelocities,
          age: 0,
          maxAge: 7.2
        };
        const vPlane1 = scene.getObjectByName('explosion_video_plane_1') as THREE.Mesh;
        const vPlane2 = scene.getObjectByName('explosion_video_plane_2') as THREE.Mesh;
        const coreGlow = scene.getObjectByName('explosion_core_glow') as THREE.Mesh;
        const lensFlare = scene.getObjectByName('explosion_lens_flare') as THREE.Mesh;
        const shockwave1 = scene.getObjectByName('explosion_shockwave_1') as THREE.Mesh;
        const shockwave2 = scene.getObjectByName('explosion_shockwave_2') as THREE.Mesh;

        // Animate the expanding kinetic shockwaves
        if (shockwave1 && shockwave1.material instanceof THREE.MeshBasicMaterial) {
          const mat = shockwave1.material;
          shockwave1.scale.set(0.1, 0.1, 1.0);
          mat.opacity = 1.0;
          shockwave1.visible = true;
          gsap.to(shockwave1.scale, {
            x: 8.5,
            y: 8.5,
            duration: 3.5,
            ease: 'power3.out',
            onComplete: () => { shockwave1.visible = false; }
          });
          gsap.to(mat, {
            opacity: 0,
            duration: 3.2,
            ease: 'sine.inOut'
          });
        }

        if (shockwave2 && shockwave2.material instanceof THREE.MeshBasicMaterial) {
          const mat = shockwave2.material;
          shockwave2.scale.set(0.1, 0.1, 1.0);
          mat.opacity = 0.8;
          shockwave2.visible = true;
          gsap.to(shockwave2.scale, {
            x: 10.0,
            y: 10.0,
            duration: 4.2,
            ease: 'power2.out',
            onComplete: () => { shockwave2.visible = false; }
          });
          gsap.to(mat, {
            opacity: 0,
            duration: 3.8,
            ease: 'sine.inOut'
          });
        }

        // Animate the Radial Cosmic Glow Plane to simulate 3D shockwave volume expansion
        if (coreGlow && coreGlow.material instanceof THREE.MeshBasicMaterial) {
          const mat = coreGlow.material;
          coreGlow.scale.set(0.1, 0.1, 1.0);
          mat.opacity = 1.0;
          coreGlow.visible = true;

          gsap.to(coreGlow.scale, {
            x: 2.6,
            y: 2.6,
            duration: 1.1,
            ease: 'power3.out',
            onComplete: () => {
              gsap.to(mat, {
                opacity: 0,
                duration: 4.8,
                ease: 'sine.inOut',
                onComplete: () => {
                  coreGlow.visible = false;
                }
              });
              gsap.to(coreGlow.scale, {
                x: 4.2,
                y: 4.2,
                duration: 4.8,
                ease: 'sine.out',
              });
            }
          });
        }

        // Animate the Horizontal Anamorphic Lens Flare Line Plane matching the blinding center source beam
        if (lensFlare && lensFlare.material instanceof THREE.MeshBasicMaterial) {
          const mat = lensFlare.material;

// --------------------------------

            sparkColors[i * 3] = 0.1;
            sparkColors[i * 3 + 1] = 0.85 + Math.random() * 0.15;
            sparkColors[i * 3 + 2] = 1.0;
          }
        }

        const sparkGeom = new THREE.BufferGeometry();
        sparkGeom.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
        sparkGeom.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));

        const sparkMat = new THREE.PointsMaterial({
          size: 3.5,
          map: createSparkTexture(),
          transparent: true,
          opacity: 1.0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          vertexColors: true
        });

        const sparks = new THREE.Points(sparkGeom, sparkMat);
        sparks.name = 'explosion_sparks';
        scene.add(sparks);
        explosionSparksRef.current = sparks;
        (sparks as any).userData = {
          velocities: sparkVelocities,
          age: 0,
          maxAge: 7.2
        };
        const vPlane1 = scene.getObjectByName('explosion_video_plane_1') as THREE.Mesh;
        const vPlane2 = scene.getObjectByName('explosion_video_plane_2') as THREE.Mesh;
        const coreGlow = scene.getObjectByName('explosion_core_glow') as THREE.Mesh;
        const lensFlare = scene.getObjectByName('explosion_lens_flare') as THREE.Mesh;
        const shockwave1 = scene.getObjectByName('explosion_shockwave_1') as THREE.Mesh;
        const shockwave2 = scene.getObjectByName('explosion_shockwave_2') as THREE.Mesh;

        // Animate the expanding kinetic shockwaves
        if (shockwave1 && shockwave1.material instanceof THREE.MeshBasicMaterial) {
          const mat = shockwave1.material;
          shockwave1.scale.set(0.1, 0.1, 1.0);
          mat.opacity = 1.0;
          shockwave1.visible = true;
          gsap.to(shockwave1.scale, {
            x: 8.5,
            y: 8.5,
            duration: 3.5,
            ease: 'power3.out',
            onComplete: () => { shockwave1.visible = false; }
          });
          gsap.to(mat, {
            opacity: 0,
            duration: 3.2,
            ease: 'sine.inOut'
          });
        }

        if (shockwave2 && shockwave2.material instanceof THREE.MeshBasicMaterial) {
          const mat = shockwave2.material;
          shockwave2.scale.set(0.1, 0.1, 1.0);
          mat.opacity = 0.8;
          shockwave2.visible = true;
          gsap.to(shockwave2.scale, {
            x: 10.0,
            y: 10.0,
            duration: 4.2,
            ease: 'power2.out',
            onComplete: () => { shockwave2.visible = false; }
          });
          gsap.to(mat, {
            opacity: 0,
            duration: 3.8,
            ease: 'sine.inOut'
          });
        }

        // Animate the Radial Cosmic Glow Plane to simulate 3D shockwave volume expansion
        if (coreGlow && coreGlow.material instanceof THREE.MeshBasicMaterial) {
          const mat = coreGlow.material;
          coreGlow.scale.set(0.1, 0.1, 1.0);
          mat.opacity = 1.0;
          coreGlow.visible = true;

          gsap.to(coreGlow.scale, {
            x: 2.6,
            y: 2.6,
            duration: 1.1,
            ease: 'power3.out',
            onComplete: () => {
              gsap.to(mat, {
                opacity: 0,
                duration: 4.8,
                ease: 'sine.inOut',
                onComplete: () => {
                  coreGlow.visible = false;
                }
              });
              gsap.to(coreGlow.scale, {
                x: 4.2,
                y: 4.2,
                duration: 4.8,
                ease: 'sine.out',
              });
            }
          });
        }

        // Animate the Horizontal Anamorphic Lens Flare Line Plane matching the blinding center source beam
        if (lensFlare && lensFlare.material instanceof THREE.MeshBasicMaterial) {
          const mat = lensFlare.material;
          lensFlare.scale.set(0.1, 1.0, 1.0);

// --------------------------------

        // Animate the Horizontal Anamorphic Lens Flare Line Plane matching the blinding center source beam
        if (lensFlare && lensFlare.material instanceof THREE.MeshBasicMaterial) {
          const mat = lensFlare.material;
          lensFlare.scale.set(0.1, 1.0, 1.0);
          mat.opacity = 1.0;
          lensFlare.visible = true;

          gsap.to(lensFlare.scale, {
            x: 1.4,
            duration: 0.35,
            ease: 'expo.out',
            onComplete: () => {
              gsap.to(mat, {
                opacity: 0,
                duration: 2.6,
                ease: 'power2.out',
                onComplete: () => {
                  lensFlare.visible = false;
                }
              });
              gsap.to(lensFlare.scale, {
                x: 1.8,
                y: 0.04, // squeeze vertically to simulate cooling thin lens reflections
                duration: 2.6,
                ease: 'power2.out'
              });
            }
          });
        }

        const vPlane3 = scene.getObjectByName('explosion_video_plane_3') as THREE.Mesh;
        const vPlane4 = scene.getObjectByName('explosion_video_plane_4') as THREE.Mesh;

        // Relativistic Space-Time Camera FOV warp shockwave (simulates powerful 3D kinetic blast waves)
        if (cameraRef.current) {
          cameraRef.current.fov = 72; // instant intense spatial expansion
          cameraRef.current.updateProjectionMatrix();
          gsap.to(cameraRef.current, {
            fov: 34, // slowly contract to cinematic zoom focus
            duration: 4.8,
            ease: 'power3.out',
            onUpdate: () => {
              if (cameraRef.current) cameraRef.current.updateProjectionMatrix();
            }
          });
        }

        if (vPlane1 && vPlane1.material instanceof THREE.MeshBasicMaterial) {
          const mat1 = vPlane1.material;
          const videoEl = (mat1.map && (mat1.map as any).image) as HTMLVideoElement | undefined;
          
          if (videoEl) {
            videoEl.currentTime = 0;
            videoEl.play().catch((err) => console.log('Supernova video playback error (ignorable):', err));
          }
          
          vPlane1.scale.set(0.7, 0.7, 1.0);
          mat1.opacity = 0.0;
          vPlane1.visible = true;

          // Fade-in instantly with extreme radiance, then decay slowly over the sequence
          gsap.to(mat1, {
            opacity: 1.0,
            duration: 0.08,
            ease: 'linear',
            onComplete: () => {
              gsap.to(mat1, {
                opacity: 0,
                duration: 7.0,
                ease: 'power1.out',
                onComplete: () => {
                  vPlane1.visible = false;
                }
              });
            }
          });

          // Expand outer shockwave envelope slowly
          gsap.to(vPlane1.scale, {
            x: 2.6,
            y: 2.6,
            duration: 7.2,
            ease: 'sine.out'
          });
        }

        if (vPlane2 && vPlane2.material instanceof THREE.MeshBasicMaterial) {
          const mat2 = vPlane2.material;
          vPlane2.scale.set(0.5, 0.5, 1.0);
          mat2.opacity = 0.0;
          vPlane2.visible = true;

          // Slightly delayed overlap to mimic dimensional stardust thickness and volumetric dynamics
          gsap.delayedCall(0.12, () => {
            gsap.to(mat2, {
              opacity: 0.90,
              duration: 0.12,
              ease: 'linear',
              onComplete: () => {
                gsap.to(mat2, {
                  opacity: 0,
                  duration: 5.8,
                  ease: 'power2.out',
                  onComplete: () => {
                    vPlane2.visible = false;
                  }
                });
              }
            });


// --------------------------------

        if (lensFlare && lensFlare.material instanceof THREE.MeshBasicMaterial) {
          const mat = lensFlare.material;
          lensFlare.scale.set(0.1, 1.0, 1.0);
          mat.opacity = 1.0;
          lensFlare.visible = true;

          gsap.to(lensFlare.scale, {
            x: 1.4,
            duration: 0.35,
            ease: 'expo.out',
            onComplete: () => {
              gsap.to(mat, {
                opacity: 0,
                duration: 2.6,
                ease: 'power2.out',
                onComplete: () => {
                  lensFlare.visible = false;
                }
              });
              gsap.to(lensFlare.scale, {
                x: 1.8,
                y: 0.04, // squeeze vertically to simulate cooling thin lens reflections
                duration: 2.6,
                ease: 'power2.out'
              });
            }
          });
        }

        const vPlane3 = scene.getObjectByName('explosion_video_plane_3') as THREE.Mesh;
        const vPlane4 = scene.getObjectByName('explosion_video_plane_4') as THREE.Mesh;

        // Relativistic Space-Time Camera FOV warp shockwave (simulates powerful 3D kinetic blast waves)
        if (cameraRef.current) {
          cameraRef.current.fov = 72; // instant intense spatial expansion
          cameraRef.current.updateProjectionMatrix();
          gsap.to(cameraRef.current, {
            fov: 34, // slowly contract to cinematic zoom focus
            duration: 4.8,
            ease: 'power3.out',
            onUpdate: () => {
              if (cameraRef.current) cameraRef.current.updateProjectionMatrix();
            }
          });
        }

        if (vPlane1 && vPlane1.material instanceof THREE.MeshBasicMaterial) {
          const mat1 = vPlane1.material;
          const videoEl = (mat1.map && (mat1.map as any).image) as HTMLVideoElement | undefined;
          
          if (videoEl) {
            videoEl.currentTime = 0;
            videoEl.play().catch((err) => console.log('Supernova video playback error (ignorable):', err));
          }
          
          vPlane1.scale.set(0.7, 0.7, 1.0);
          mat1.opacity = 0.0;
          vPlane1.visible = true;

          // Fade-in instantly with extreme radiance, then decay slowly over the sequence
          gsap.to(mat1, {
            opacity: 1.0,
            duration: 0.08,
            ease: 'linear',
            onComplete: () => {
              gsap.to(mat1, {
                opacity: 0,
                duration: 7.0,
                ease: 'power1.out',
                onComplete: () => {
                  vPlane1.visible = false;
                }
              });
            }
          });

          // Expand outer shockwave envelope slowly
          gsap.to(vPlane1.scale, {
            x: 2.6,
            y: 2.6,
            duration: 7.2,
            ease: 'sine.out'
          });
        }

        if (vPlane2 && vPlane2.material instanceof THREE.MeshBasicMaterial) {
          const mat2 = vPlane2.material;
          vPlane2.scale.set(0.5, 0.5, 1.0);
          mat2.opacity = 0.0;
          vPlane2.visible = true;

          // Slightly delayed overlap to mimic dimensional stardust thickness and volumetric dynamics
          gsap.delayedCall(0.12, () => {
            gsap.to(mat2, {
              opacity: 0.90,
              duration: 0.12,
              ease: 'linear',
              onComplete: () => {
                gsap.to(mat2, {
                  opacity: 0,
                  duration: 5.8,
                  ease: 'power2.out',
                  onComplete: () => {
                    vPlane2.visible = false;
                  }
                });
              }
            });

            gsap.to(vPlane2.scale, {

// --------------------------------

              });
              gsap.to(lensFlare.scale, {
                x: 1.8,
                y: 0.04, // squeeze vertically to simulate cooling thin lens reflections
                duration: 2.6,
                ease: 'power2.out'
              });
            }
          });
        }

        const vPlane3 = scene.getObjectByName('explosion_video_plane_3') as THREE.Mesh;
        const vPlane4 = scene.getObjectByName('explosion_video_plane_4') as THREE.Mesh;

        // Relativistic Space-Time Camera FOV warp shockwave (simulates powerful 3D kinetic blast waves)
        if (cameraRef.current) {
          cameraRef.current.fov = 72; // instant intense spatial expansion
          cameraRef.current.updateProjectionMatrix();
          gsap.to(cameraRef.current, {
            fov: 34, // slowly contract to cinematic zoom focus
            duration: 4.8,
            ease: 'power3.out',
            onUpdate: () => {
              if (cameraRef.current) cameraRef.current.updateProjectionMatrix();
            }
          });
        }

        if (vPlane1 && vPlane1.material instanceof THREE.MeshBasicMaterial) {
          const mat1 = vPlane1.material;
          const videoEl = (mat1.map && (mat1.map as any).image) as HTMLVideoElement | undefined;
          
          if (videoEl) {
            videoEl.currentTime = 0;
            videoEl.play().catch((err) => console.log('Supernova video playback error (ignorable):', err));
          }
          
          vPlane1.scale.set(0.7, 0.7, 1.0);
          mat1.opacity = 0.0;
          vPlane1.visible = true;

          // Fade-in instantly with extreme radiance, then decay slowly over the sequence
          gsap.to(mat1, {
            opacity: 1.0,
            duration: 0.08,
            ease: 'linear',
            onComplete: () => {
              gsap.to(mat1, {
                opacity: 0,
                duration: 7.0,
                ease: 'power1.out',
                onComplete: () => {
                  vPlane1.visible = false;
                }
              });
            }
          });

          // Expand outer shockwave envelope slowly
          gsap.to(vPlane1.scale, {
            x: 2.6,
            y: 2.6,
            duration: 7.2,
            ease: 'sine.out'
          });
        }

        if (vPlane2 && vPlane2.material instanceof THREE.MeshBasicMaterial) {
          const mat2 = vPlane2.material;
          vPlane2.scale.set(0.5, 0.5, 1.0);
          mat2.opacity = 0.0;
          vPlane2.visible = true;

          // Slightly delayed overlap to mimic dimensional stardust thickness and volumetric dynamics
          gsap.delayedCall(0.12, () => {
            gsap.to(mat2, {
              opacity: 0.90,
              duration: 0.12,
              ease: 'linear',
              onComplete: () => {
                gsap.to(mat2, {
                  opacity: 0,
                  duration: 5.8,
                  ease: 'power2.out',
                  onComplete: () => {
                    vPlane2.visible = false;
                  }
                });
              }
            });

            gsap.to(vPlane2.scale, {
              x: 1.9,
              y: 1.9,
              duration: 6.2,
              ease: 'power1.out'
            });
          });
        }

        if (vPlane3 && vPlane3.material instanceof THREE.MeshBasicMaterial) {
          const mat3 = vPlane3.material;
          vPlane3.scale.set(0.8, 0.8, 1.0);
          mat3.opacity = 0.0;
          vPlane3.visible = true;

          // Inner core thermonuclear fireball expansion
          gsap.delayedCall(0.20, () => {
            gsap.to(mat3, {
              opacity: 0.95,

// --------------------------------

                x: 1.8,
                y: 0.04, // squeeze vertically to simulate cooling thin lens reflections
                duration: 2.6,
                ease: 'power2.out'
              });
            }
          });
        }

        const vPlane3 = scene.getObjectByName('explosion_video_plane_3') as THREE.Mesh;
        const vPlane4 = scene.getObjectByName('explosion_video_plane_4') as THREE.Mesh;

        // Relativistic Space-Time Camera FOV warp shockwave (simulates powerful 3D kinetic blast waves)
        if (cameraRef.current) {
          cameraRef.current.fov = 72; // instant intense spatial expansion
          cameraRef.current.updateProjectionMatrix();
          gsap.to(cameraRef.current, {
            fov: 34, // slowly contract to cinematic zoom focus
            duration: 4.8,
            ease: 'power3.out',
            onUpdate: () => {
              if (cameraRef.current) cameraRef.current.updateProjectionMatrix();
            }
          });
        }

        if (vPlane1 && vPlane1.material instanceof THREE.MeshBasicMaterial) {
          const mat1 = vPlane1.material;
          const videoEl = (mat1.map && (mat1.map as any).image) as HTMLVideoElement | undefined;
          
          if (videoEl) {
            videoEl.currentTime = 0;
            videoEl.play().catch((err) => console.log('Supernova video playback error (ignorable):', err));
          }
          
          vPlane1.scale.set(0.7, 0.7, 1.0);
          mat1.opacity = 0.0;
          vPlane1.visible = true;

          // Fade-in instantly with extreme radiance, then decay slowly over the sequence
          gsap.to(mat1, {
            opacity: 1.0,
            duration: 0.08,
            ease: 'linear',
            onComplete: () => {
              gsap.to(mat1, {
                opacity: 0,
                duration: 7.0,
                ease: 'power1.out',
                onComplete: () => {
                  vPlane1.visible = false;
                }
              });
            }
          });

          // Expand outer shockwave envelope slowly
          gsap.to(vPlane1.scale, {
            x: 2.6,
            y: 2.6,
            duration: 7.2,
            ease: 'sine.out'
          });
        }

        if (vPlane2 && vPlane2.material instanceof THREE.MeshBasicMaterial) {
          const mat2 = vPlane2.material;
          vPlane2.scale.set(0.5, 0.5, 1.0);
          mat2.opacity = 0.0;
          vPlane2.visible = true;

          // Slightly delayed overlap to mimic dimensional stardust thickness and volumetric dynamics
          gsap.delayedCall(0.12, () => {
            gsap.to(mat2, {
              opacity: 0.90,
              duration: 0.12,
              ease: 'linear',
              onComplete: () => {
                gsap.to(mat2, {
                  opacity: 0,
                  duration: 5.8,
                  ease: 'power2.out',
                  onComplete: () => {
                    vPlane2.visible = false;
                  }
                });
              }
            });

            gsap.to(vPlane2.scale, {
              x: 1.9,
              y: 1.9,
              duration: 6.2,
              ease: 'power1.out'
            });
          });
        }

        if (vPlane3 && vPlane3.material instanceof THREE.MeshBasicMaterial) {
          const mat3 = vPlane3.material;
          vPlane3.scale.set(0.8, 0.8, 1.0);
          mat3.opacity = 0.0;
          vPlane3.visible = true;

          // Inner core thermonuclear fireball expansion
          gsap.delayedCall(0.20, () => {
            gsap.to(mat3, {
              opacity: 0.95,
              duration: 0.15,
              ease: 'linear',

// --------------------------------

                y: 0.04, // squeeze vertically to simulate cooling thin lens reflections
                duration: 2.6,
                ease: 'power2.out'
              });
            }
          });
        }

        const vPlane3 = scene.getObjectByName('explosion_video_plane_3') as THREE.Mesh;
        const vPlane4 = scene.getObjectByName('explosion_video_plane_4') as THREE.Mesh;

        // Relativistic Space-Time Camera FOV warp shockwave (simulates powerful 3D kinetic blast waves)
        if (cameraRef.current) {
          cameraRef.current.fov = 72; // instant intense spatial expansion
          cameraRef.current.updateProjectionMatrix();
          gsap.to(cameraRef.current, {
            fov: 34, // slowly contract to cinematic zoom focus
            duration: 4.8,
            ease: 'power3.out',
            onUpdate: () => {
              if (cameraRef.current) cameraRef.current.updateProjectionMatrix();
            }
          });
        }

        if (vPlane1 && vPlane1.material instanceof THREE.MeshBasicMaterial) {
          const mat1 = vPlane1.material;
          const videoEl = (mat1.map && (mat1.map as any).image) as HTMLVideoElement | undefined;
          
          if (videoEl) {
            videoEl.currentTime = 0;
            videoEl.play().catch((err) => console.log('Supernova video playback error (ignorable):', err));
          }
          
          vPlane1.scale.set(0.7, 0.7, 1.0);
          mat1.opacity = 0.0;
          vPlane1.visible = true;

          // Fade-in instantly with extreme radiance, then decay slowly over the sequence
          gsap.to(mat1, {
            opacity: 1.0,
            duration: 0.08,
            ease: 'linear',
            onComplete: () => {
              gsap.to(mat1, {
                opacity: 0,
                duration: 7.0,
                ease: 'power1.out',
                onComplete: () => {
                  vPlane1.visible = false;
                }
              });
            }
          });

          // Expand outer shockwave envelope slowly
          gsap.to(vPlane1.scale, {
            x: 2.6,
            y: 2.6,
            duration: 7.2,
            ease: 'sine.out'
          });
        }

        if (vPlane2 && vPlane2.material instanceof THREE.MeshBasicMaterial) {
          const mat2 = vPlane2.material;
          vPlane2.scale.set(0.5, 0.5, 1.0);
          mat2.opacity = 0.0;
          vPlane2.visible = true;

          // Slightly delayed overlap to mimic dimensional stardust thickness and volumetric dynamics
          gsap.delayedCall(0.12, () => {
            gsap.to(mat2, {
              opacity: 0.90,
              duration: 0.12,
              ease: 'linear',
              onComplete: () => {
                gsap.to(mat2, {
                  opacity: 0,
                  duration: 5.8,
                  ease: 'power2.out',
                  onComplete: () => {
                    vPlane2.visible = false;
                  }
                });
              }
            });

            gsap.to(vPlane2.scale, {
              x: 1.9,
              y: 1.9,
              duration: 6.2,
              ease: 'power1.out'
            });
          });
        }

        if (vPlane3 && vPlane3.material instanceof THREE.MeshBasicMaterial) {
          const mat3 = vPlane3.material;
          vPlane3.scale.set(0.8, 0.8, 1.0);
          mat3.opacity = 0.0;
          vPlane3.visible = true;

          // Inner core thermonuclear fireball expansion
          gsap.delayedCall(0.20, () => {
            gsap.to(mat3, {
              opacity: 0.95,
              duration: 0.15,
              ease: 'linear',
              onComplete: () => {

// --------------------------------

                duration: 2.6,
                ease: 'power2.out'
              });
            }
          });
        }

        const vPlane3 = scene.getObjectByName('explosion_video_plane_3') as THREE.Mesh;
        const vPlane4 = scene.getObjectByName('explosion_video_plane_4') as THREE.Mesh;

        // Relativistic Space-Time Camera FOV warp shockwave (simulates powerful 3D kinetic blast waves)
        if (cameraRef.current) {
          cameraRef.current.fov = 72; // instant intense spatial expansion
          cameraRef.current.updateProjectionMatrix();
          gsap.to(cameraRef.current, {
            fov: 34, // slowly contract to cinematic zoom focus
            duration: 4.8,
            ease: 'power3.out',
            onUpdate: () => {
              if (cameraRef.current) cameraRef.current.updateProjectionMatrix();
            }
          });
        }

        if (vPlane1 && vPlane1.material instanceof THREE.MeshBasicMaterial) {
          const mat1 = vPlane1.material;
          const videoEl = (mat1.map && (mat1.map as any).image) as HTMLVideoElement | undefined;
          
          if (videoEl) {
            videoEl.currentTime = 0;
            videoEl.play().catch((err) => console.log('Supernova video playback error (ignorable):', err));
          }
          
          vPlane1.scale.set(0.7, 0.7, 1.0);
          mat1.opacity = 0.0;
          vPlane1.visible = true;

          // Fade-in instantly with extreme radiance, then decay slowly over the sequence
          gsap.to(mat1, {
            opacity: 1.0,
            duration: 0.08,
            ease: 'linear',
            onComplete: () => {
              gsap.to(mat1, {
                opacity: 0,
                duration: 7.0,
                ease: 'power1.out',
                onComplete: () => {
                  vPlane1.visible = false;
                }
              });
            }
          });

          // Expand outer shockwave envelope slowly
          gsap.to(vPlane1.scale, {
            x: 2.6,
            y: 2.6,
            duration: 7.2,
            ease: 'sine.out'
          });
        }

        if (vPlane2 && vPlane2.material instanceof THREE.MeshBasicMaterial) {
          const mat2 = vPlane2.material;
          vPlane2.scale.set(0.5, 0.5, 1.0);
          mat2.opacity = 0.0;
          vPlane2.visible = true;

          // Slightly delayed overlap to mimic dimensional stardust thickness and volumetric dynamics
          gsap.delayedCall(0.12, () => {
            gsap.to(mat2, {
              opacity: 0.90,
              duration: 0.12,
              ease: 'linear',
              onComplete: () => {
                gsap.to(mat2, {
                  opacity: 0,
                  duration: 5.8,
                  ease: 'power2.out',
                  onComplete: () => {
                    vPlane2.visible = false;
                  }
                });
              }
            });

            gsap.to(vPlane2.scale, {
              x: 1.9,
              y: 1.9,
              duration: 6.2,
              ease: 'power1.out'
            });
          });
        }

        if (vPlane3 && vPlane3.material instanceof THREE.MeshBasicMaterial) {
          const mat3 = vPlane3.material;
          vPlane3.scale.set(0.8, 0.8, 1.0);
          mat3.opacity = 0.0;
          vPlane3.visible = true;

          // Inner core thermonuclear fireball expansion
          gsap.delayedCall(0.20, () => {
            gsap.to(mat3, {
              opacity: 0.95,
              duration: 0.15,
              ease: 'linear',
              onComplete: () => {
                gsap.to(mat3, {

// --------------------------------
