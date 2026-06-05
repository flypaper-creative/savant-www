    grad.addColorStop(0.94, 'rgba(255, 130, 0, 0.85)');  // Orange fiery backing wave matching attachment!
    grad.addColorStop(1.0, 'rgba(120, 0, 255, 0)');
    
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 1024);
    
    // Draw wavy energy discharge rings for extreme photorealistic depth
    ctx.globalCompositeOperation = 'screen';
    for (let rIdx = 0; rIdx < 5; rIdx++) {
      ctx.strokeStyle = `rgba(0, 242, 255, ${0.12 - rIdx * 0.02})`;
      ctx.lineWidth = 3.0 + rIdx * 2.0;
      ctx.beginPath();
      const radius = 380 + rIdx * 20;
      const numPoints = 64;
      for (let pIdx = 0; pIdx <= numPoints; pIdx++) {
        const angle = (pIdx / numPoints) * Math.PI * 2;
        const noiseFactor = Math.sin(angle * 12.0) * 8.0;
        const px = cx + Math.cos(angle) * (radius + noiseFactor);
        const py = cy + Math.sin(angle) * (radius + noiseFactor);
        if (pIdx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
  }
  
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// Helper to generate a soft circular glow texture for explosion spark embers
function createSparkTexture(): THREE.Texture {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = 16;
    const cy = 16;
    ctx.clearRect(0, 0, 32, 32);
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 16);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.2, 'rgba(255, 230, 130, 0.9)');
    grad.addColorStop(0.5, 'rgba(255, 110, 20, 0.4)');
    grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 32);
  }
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// Helper to generate an awe-inspiring, vibrant procedural cosmic nebula cloud with high detail and dense stardust structures
function createNebulaTexture(type: 'violet' | 'orange' | 'cyan'): THREE.Texture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = 'rgba(0, 0, 0, 1)';
    ctx.fillRect(0, 0, 1024, 1024);

    // Turn on screen composite mode for high-luminosity color blends
    ctx.globalCompositeOperation = 'screen';

    // Generates complex, organic cluster-like gas clouds by drawing offset soft gradients
    const drawCloudCluster = (cx: number, cy: number, baseRadius: number, colors: string[]) => {
      const passes = 12;
      for (let p = 0; p < passes; p++) {
        const angle = (p / passes) * Math.PI * 2 + Math.random() * 0.4;
        const distance = Math.random() * (baseRadius * 0.55);
        const px = cx + Math.cos(angle) * distance;
        const py = cy + Math.sin(angle) * distance;
        const radius = baseRadius * (0.45 + Math.random() * 0.65);

        const grad = ctx.createRadialGradient(px, py, 0, px, py, radius);
        grad.addColorStop(0, colors[0]);
        grad.addColorStop(0.25, colors[1]);
        grad.addColorStop(0.55, colors[2]);
        grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (type === 'violet') {
      // Deep violet, cosmic indigo & magenta gas filaments
      drawCloudCluster(512, 512, 420, [
        'rgba(147, 51, 234, 0.45)', // intense violet core
        'rgba(79, 70, 229, 0.28)',    // deep royal indigo
        'rgba(219, 39, 119, 0.12)',   // gaseous magenta
      ]);
      drawCloudCluster(380, 420, 280, [
        'rgba(99, 102, 241, 0.35)',   // electric indigo
        'rgba(147, 51, 234, 0.22)',   // soft violet boundaries
        'rgba(0, 0, 0, 0)',
      ]);
    } else if (type === 'orange') {
      // Hot copper stellar nursery, burning dust nodes, magmatic filaments
      drawCloudCluster(512, 512, 400, [
        'rgba(249, 115, 22, 0.38)',   // burning orange center
        'rgba(234, 88, 12, 0.25)',    // molten copper gas
        'rgba(220, 38, 38, 0.08)',    // hot hydrogen red
      ]);
      drawCloudCluster(620, 580, 250, [
        'rgba(253, 186, 116, 0.30)',  // bright stardust glowing amber
        'rgba(249, 115, 22, 0.18)',   // orange fringe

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

// --------------------------------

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
    );

// --------------------------------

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
    );
    camera.position.set(0, 0.4, 14); // Cinematic starting coordinate
    cameraRef.current = camera;


// --------------------------------

    spotLight.shadow.mapSize.width = 1024; // Safer, high-performance crisp shadow mapping
    spotLight.shadow.mapSize.height = 1024;
    spotLight.shadow.camera.near = 0.5;
    spotLight.shadow.camera.far = 150;
    spotLight.shadow.bias = -0.00015;
    camera.add(spotLight);

    const spotLightTarget = new THREE.Object3D();
    spotLightTarget.position.set(0, 0, -50);
    camera.add(spotLightTarget);
    spotLight.target = spotLightTarget;
    shipSpotlightRef.current = spotLight;

    // Volumetric 3D Light Dust Cone (Unreal Engine atmospheric scatter likeness)
    const coneGeom = new THREE.ConeGeometry(8, 60, 32, 1, true);
    coneGeom.translate(0, -30, 0);
    coneGeom.rotateX(Math.PI / 2);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coneMesh = new THREE.Mesh(coneGeom, coneMat);
    coneMesh.position.set(0, 0, 0);
    camera.add(coneMesh);
    spotlightConeRef.current = coneMesh;

    // Dynamic Explosion Point Light Source (warm Golden White)
    const explosionLight = new THREE.PointLight(0xffedd5, 0, 600);
    explosionLight.position.set(0, 0, -200);
    scene.add(explosionLight);
    explosionLightRef.current = explosionLight;

    // 1. Add Photorealistic Multicolored Starfield (3000 particle points)
    const starCount = 3000;
    const starGeometry = new THREE.BufferGeometry();
    const starCoords = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const idx = i * 3;
      // Scatter coordinates across a deep view arena
      starCoords[idx] = (Math.random() - 0.5) * 110;     // X
      starCoords[idx + 1] = (Math.random() - 0.5) * 100; // Y
      starCoords[idx + 2] = (Math.random() - 0.5) * 160 - 60; // Z

      // Assign organic celestial star spectral profiles:
      const prob = Math.random();
      if (prob < 0.28) {
        // Deep hot Class O/B stars (Brilliant Icy Blue)
        starColors[idx] = 0.72;
        starColors[idx + 1] = 0.85;
        starColors[idx + 2] = 1.0;
      } else if (prob < 0.44) {
        // Soft Class K dwarf/giant stars (Gentle Amber Orange)
        starColors[idx] = 1.0;
        starColors[idx + 1] = 0.74;
        starColors[idx + 2] = 0.55;
      } else if (prob < 0.52) {
        // M-class hypergiant highlights (Crimson Ruby Sparkles)
        starColors[idx] = 1.0;
        starColors[idx + 1] = 0.42;
        starColors[idx + 2] = 0.38;
      } else {
        // Pure high-temperature white stars (Standard celestial white)
        starColors[idx] = 0.98;
        starColors[idx + 1] = 0.98;
        starColors[idx + 2] = 0.98;
      }
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starCoords, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 0.16, // Beautiful visible diameter
      map: createStarTexture(), // Circular radial gradient glow map
      vertexColors: true, // Multi-colored star profiles active!
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending, // realistic starlight overlays
      depthWrite: false,
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
    starsRef.current = stars;

    // 1B. Create a high-fidelity dynamic Hyperspace Streak Field (Line Segments)
    const warpLineCount = 800;
    const warpGeometry = new THREE.BufferGeometry();
    const warpCoords = new Float32Array(warpLineCount * 2 * 3); // 2 points per segment (start + end), 3 values each
    const warpColors = new Float32Array(warpLineCount * 2 * 3);

    for (let i = 0; i < warpLineCount; i++) {
      const idx = i * 2 * 3;
      
      // Scatter initial positions in a wider radial channel (cylinder format around Z)
      const radius = 12 + Math.random() * 55;
      const angle = Math.random() * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const z = (Math.random() - 0.5) * 160 - 60; // scattered depth

      // Start vertex (head of the streak)
      warpCoords[idx] = x;
      warpCoords[idx + 1] = y;

// --------------------------------

    spotLight.shadow.mapSize.height = 1024;
    spotLight.shadow.camera.near = 0.5;
    spotLight.shadow.camera.far = 150;
    spotLight.shadow.bias = -0.00015;
    camera.add(spotLight);

    const spotLightTarget = new THREE.Object3D();
    spotLightTarget.position.set(0, 0, -50);
    camera.add(spotLightTarget);
    spotLight.target = spotLightTarget;
    shipSpotlightRef.current = spotLight;

    // Volumetric 3D Light Dust Cone (Unreal Engine atmospheric scatter likeness)
    const coneGeom = new THREE.ConeGeometry(8, 60, 32, 1, true);
    coneGeom.translate(0, -30, 0);
    coneGeom.rotateX(Math.PI / 2);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coneMesh = new THREE.Mesh(coneGeom, coneMat);
    coneMesh.position.set(0, 0, 0);
    camera.add(coneMesh);
    spotlightConeRef.current = coneMesh;

    // Dynamic Explosion Point Light Source (warm Golden White)
    const explosionLight = new THREE.PointLight(0xffedd5, 0, 600);
    explosionLight.position.set(0, 0, -200);
    scene.add(explosionLight);
    explosionLightRef.current = explosionLight;

    // 1. Add Photorealistic Multicolored Starfield (3000 particle points)
    const starCount = 3000;
    const starGeometry = new THREE.BufferGeometry();
    const starCoords = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const idx = i * 3;
      // Scatter coordinates across a deep view arena
      starCoords[idx] = (Math.random() - 0.5) * 110;     // X
      starCoords[idx + 1] = (Math.random() - 0.5) * 100; // Y
      starCoords[idx + 2] = (Math.random() - 0.5) * 160 - 60; // Z

      // Assign organic celestial star spectral profiles:
      const prob = Math.random();
      if (prob < 0.28) {
        // Deep hot Class O/B stars (Brilliant Icy Blue)
        starColors[idx] = 0.72;
        starColors[idx + 1] = 0.85;
        starColors[idx + 2] = 1.0;
      } else if (prob < 0.44) {
        // Soft Class K dwarf/giant stars (Gentle Amber Orange)
        starColors[idx] = 1.0;
        starColors[idx + 1] = 0.74;
        starColors[idx + 2] = 0.55;
      } else if (prob < 0.52) {
        // M-class hypergiant highlights (Crimson Ruby Sparkles)
        starColors[idx] = 1.0;
        starColors[idx + 1] = 0.42;
        starColors[idx + 2] = 0.38;
      } else {
        // Pure high-temperature white stars (Standard celestial white)
        starColors[idx] = 0.98;
        starColors[idx + 1] = 0.98;
        starColors[idx + 2] = 0.98;
      }
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starCoords, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 0.16, // Beautiful visible diameter
      map: createStarTexture(), // Circular radial gradient glow map
      vertexColors: true, // Multi-colored star profiles active!
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending, // realistic starlight overlays
      depthWrite: false,
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
    starsRef.current = stars;

    // 1B. Create a high-fidelity dynamic Hyperspace Streak Field (Line Segments)
    const warpLineCount = 800;
    const warpGeometry = new THREE.BufferGeometry();
    const warpCoords = new Float32Array(warpLineCount * 2 * 3); // 2 points per segment (start + end), 3 values each
    const warpColors = new Float32Array(warpLineCount * 2 * 3);

    for (let i = 0; i < warpLineCount; i++) {
      const idx = i * 2 * 3;
      
      // Scatter initial positions in a wider radial channel (cylinder format around Z)
      const radius = 12 + Math.random() * 55;
      const angle = Math.random() * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const z = (Math.random() - 0.5) * 160 - 60; // scattered depth

      // Start vertex (head of the streak)
      warpCoords[idx] = x;
      warpCoords[idx + 1] = y;
      warpCoords[idx + 2] = z;

// --------------------------------

    spotLight.shadow.camera.near = 0.5;
    spotLight.shadow.camera.far = 150;
    spotLight.shadow.bias = -0.00015;
    camera.add(spotLight);

    const spotLightTarget = new THREE.Object3D();
    spotLightTarget.position.set(0, 0, -50);
    camera.add(spotLightTarget);
    spotLight.target = spotLightTarget;
    shipSpotlightRef.current = spotLight;

    // Volumetric 3D Light Dust Cone (Unreal Engine atmospheric scatter likeness)
    const coneGeom = new THREE.ConeGeometry(8, 60, 32, 1, true);
    coneGeom.translate(0, -30, 0);
    coneGeom.rotateX(Math.PI / 2);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coneMesh = new THREE.Mesh(coneGeom, coneMat);
    coneMesh.position.set(0, 0, 0);
    camera.add(coneMesh);
    spotlightConeRef.current = coneMesh;

    // Dynamic Explosion Point Light Source (warm Golden White)
    const explosionLight = new THREE.PointLight(0xffedd5, 0, 600);
    explosionLight.position.set(0, 0, -200);
    scene.add(explosionLight);
    explosionLightRef.current = explosionLight;

    // 1. Add Photorealistic Multicolored Starfield (3000 particle points)
    const starCount = 3000;
    const starGeometry = new THREE.BufferGeometry();
    const starCoords = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const idx = i * 3;
      // Scatter coordinates across a deep view arena
      starCoords[idx] = (Math.random() - 0.5) * 110;     // X
      starCoords[idx + 1] = (Math.random() - 0.5) * 100; // Y
      starCoords[idx + 2] = (Math.random() - 0.5) * 160 - 60; // Z

      // Assign organic celestial star spectral profiles:
      const prob = Math.random();
      if (prob < 0.28) {
        // Deep hot Class O/B stars (Brilliant Icy Blue)
        starColors[idx] = 0.72;
        starColors[idx + 1] = 0.85;
        starColors[idx + 2] = 1.0;
      } else if (prob < 0.44) {
        // Soft Class K dwarf/giant stars (Gentle Amber Orange)
        starColors[idx] = 1.0;
        starColors[idx + 1] = 0.74;
        starColors[idx + 2] = 0.55;
      } else if (prob < 0.52) {
        // M-class hypergiant highlights (Crimson Ruby Sparkles)
        starColors[idx] = 1.0;
        starColors[idx + 1] = 0.42;
        starColors[idx + 2] = 0.38;
      } else {
        // Pure high-temperature white stars (Standard celestial white)
        starColors[idx] = 0.98;
        starColors[idx + 1] = 0.98;
        starColors[idx + 2] = 0.98;
      }
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starCoords, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 0.16, // Beautiful visible diameter
      map: createStarTexture(), // Circular radial gradient glow map
      vertexColors: true, // Multi-colored star profiles active!
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending, // realistic starlight overlays
      depthWrite: false,
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
    starsRef.current = stars;

    // 1B. Create a high-fidelity dynamic Hyperspace Streak Field (Line Segments)
    const warpLineCount = 800;
    const warpGeometry = new THREE.BufferGeometry();
    const warpCoords = new Float32Array(warpLineCount * 2 * 3); // 2 points per segment (start + end), 3 values each
    const warpColors = new Float32Array(warpLineCount * 2 * 3);

    for (let i = 0; i < warpLineCount; i++) {
      const idx = i * 2 * 3;
      
      // Scatter initial positions in a wider radial channel (cylinder format around Z)
      const radius = 12 + Math.random() * 55;
      const angle = Math.random() * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const z = (Math.random() - 0.5) * 160 - 60; // scattered depth

      // Start vertex (head of the streak)
      warpCoords[idx] = x;
      warpCoords[idx + 1] = y;
      warpCoords[idx + 2] = z;


// --------------------------------

    spotLight.shadow.camera.far = 150;
    spotLight.shadow.bias = -0.00015;
    camera.add(spotLight);

    const spotLightTarget = new THREE.Object3D();
    spotLightTarget.position.set(0, 0, -50);
    camera.add(spotLightTarget);
    spotLight.target = spotLightTarget;
    shipSpotlightRef.current = spotLight;

    // Volumetric 3D Light Dust Cone (Unreal Engine atmospheric scatter likeness)
    const coneGeom = new THREE.ConeGeometry(8, 60, 32, 1, true);
    coneGeom.translate(0, -30, 0);
    coneGeom.rotateX(Math.PI / 2);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coneMesh = new THREE.Mesh(coneGeom, coneMat);
    coneMesh.position.set(0, 0, 0);
    camera.add(coneMesh);
    spotlightConeRef.current = coneMesh;

    // Dynamic Explosion Point Light Source (warm Golden White)
    const explosionLight = new THREE.PointLight(0xffedd5, 0, 600);
    explosionLight.position.set(0, 0, -200);
    scene.add(explosionLight);
    explosionLightRef.current = explosionLight;

    // 1. Add Photorealistic Multicolored Starfield (3000 particle points)
    const starCount = 3000;
    const starGeometry = new THREE.BufferGeometry();
    const starCoords = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const idx = i * 3;
      // Scatter coordinates across a deep view arena
      starCoords[idx] = (Math.random() - 0.5) * 110;     // X
      starCoords[idx + 1] = (Math.random() - 0.5) * 100; // Y
      starCoords[idx + 2] = (Math.random() - 0.5) * 160 - 60; // Z

      // Assign organic celestial star spectral profiles:
      const prob = Math.random();
      if (prob < 0.28) {
        // Deep hot Class O/B stars (Brilliant Icy Blue)
        starColors[idx] = 0.72;
        starColors[idx + 1] = 0.85;
        starColors[idx + 2] = 1.0;
      } else if (prob < 0.44) {
        // Soft Class K dwarf/giant stars (Gentle Amber Orange)
        starColors[idx] = 1.0;
        starColors[idx + 1] = 0.74;
        starColors[idx + 2] = 0.55;
      } else if (prob < 0.52) {
        // M-class hypergiant highlights (Crimson Ruby Sparkles)
        starColors[idx] = 1.0;
        starColors[idx + 1] = 0.42;
        starColors[idx + 2] = 0.38;
      } else {
        // Pure high-temperature white stars (Standard celestial white)
        starColors[idx] = 0.98;
        starColors[idx + 1] = 0.98;
        starColors[idx + 2] = 0.98;
      }
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starCoords, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 0.16, // Beautiful visible diameter
      map: createStarTexture(), // Circular radial gradient glow map
      vertexColors: true, // Multi-colored star profiles active!
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending, // realistic starlight overlays
      depthWrite: false,
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
    starsRef.current = stars;

    // 1B. Create a high-fidelity dynamic Hyperspace Streak Field (Line Segments)
    const warpLineCount = 800;
    const warpGeometry = new THREE.BufferGeometry();
    const warpCoords = new Float32Array(warpLineCount * 2 * 3); // 2 points per segment (start + end), 3 values each
    const warpColors = new Float32Array(warpLineCount * 2 * 3);

    for (let i = 0; i < warpLineCount; i++) {
      const idx = i * 2 * 3;
      
      // Scatter initial positions in a wider radial channel (cylinder format around Z)
      const radius = 12 + Math.random() * 55;
      const angle = Math.random() * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const z = (Math.random() - 0.5) * 160 - 60; // scattered depth

      // Start vertex (head of the streak)
      warpCoords[idx] = x;
      warpCoords[idx + 1] = y;
      warpCoords[idx + 2] = z;

      // End vertex (tail of the streak - starts same as head)

// --------------------------------

    spotLight.shadow.bias = -0.00015;
    camera.add(spotLight);

    const spotLightTarget = new THREE.Object3D();
    spotLightTarget.position.set(0, 0, -50);
    camera.add(spotLightTarget);
    spotLight.target = spotLightTarget;
    shipSpotlightRef.current = spotLight;

    // Volumetric 3D Light Dust Cone (Unreal Engine atmospheric scatter likeness)
    const coneGeom = new THREE.ConeGeometry(8, 60, 32, 1, true);
    coneGeom.translate(0, -30, 0);
    coneGeom.rotateX(Math.PI / 2);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coneMesh = new THREE.Mesh(coneGeom, coneMat);
    coneMesh.position.set(0, 0, 0);
    camera.add(coneMesh);
    spotlightConeRef.current = coneMesh;

    // Dynamic Explosion Point Light Source (warm Golden White)
    const explosionLight = new THREE.PointLight(0xffedd5, 0, 600);
    explosionLight.position.set(0, 0, -200);
    scene.add(explosionLight);
    explosionLightRef.current = explosionLight;

    // 1. Add Photorealistic Multicolored Starfield (3000 particle points)
    const starCount = 3000;
    const starGeometry = new THREE.BufferGeometry();
    const starCoords = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const idx = i * 3;
      // Scatter coordinates across a deep view arena
      starCoords[idx] = (Math.random() - 0.5) * 110;     // X
      starCoords[idx + 1] = (Math.random() - 0.5) * 100; // Y
      starCoords[idx + 2] = (Math.random() - 0.5) * 160 - 60; // Z

      // Assign organic celestial star spectral profiles:
      const prob = Math.random();
      if (prob < 0.28) {
        // Deep hot Class O/B stars (Brilliant Icy Blue)
        starColors[idx] = 0.72;
        starColors[idx + 1] = 0.85;
        starColors[idx + 2] = 1.0;
      } else if (prob < 0.44) {
        // Soft Class K dwarf/giant stars (Gentle Amber Orange)
        starColors[idx] = 1.0;
        starColors[idx + 1] = 0.74;
        starColors[idx + 2] = 0.55;
      } else if (prob < 0.52) {
        // M-class hypergiant highlights (Crimson Ruby Sparkles)
        starColors[idx] = 1.0;
        starColors[idx + 1] = 0.42;
        starColors[idx + 2] = 0.38;
      } else {
        // Pure high-temperature white stars (Standard celestial white)
        starColors[idx] = 0.98;
        starColors[idx + 1] = 0.98;
        starColors[idx + 2] = 0.98;
      }
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starCoords, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 0.16, // Beautiful visible diameter
      map: createStarTexture(), // Circular radial gradient glow map
      vertexColors: true, // Multi-colored star profiles active!
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending, // realistic starlight overlays
      depthWrite: false,
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
    starsRef.current = stars;

    // 1B. Create a high-fidelity dynamic Hyperspace Streak Field (Line Segments)
    const warpLineCount = 800;
    const warpGeometry = new THREE.BufferGeometry();
    const warpCoords = new Float32Array(warpLineCount * 2 * 3); // 2 points per segment (start + end), 3 values each
    const warpColors = new Float32Array(warpLineCount * 2 * 3);

    for (let i = 0; i < warpLineCount; i++) {
      const idx = i * 2 * 3;
      
      // Scatter initial positions in a wider radial channel (cylinder format around Z)
      const radius = 12 + Math.random() * 55;
      const angle = Math.random() * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      const z = (Math.random() - 0.5) * 160 - 60; // scattered depth

      // Start vertex (head of the streak)
      warpCoords[idx] = x;
      warpCoords[idx + 1] = y;
      warpCoords[idx + 2] = z;

      // End vertex (tail of the streak - starts same as head)
      warpCoords[idx + 3] = x;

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

// --------------------------------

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
    scene.add(explosionPlane4);

    // Procedural Cosmic Glare & Lens Flare overlapping overlays

// --------------------------------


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
      side: THREE.DoubleSide,
      depthWrite: false,
    });

// --------------------------------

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
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coreGlowMesh = new THREE.Mesh(coreGlowGeo, coreGlowMat);

// --------------------------------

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
    coreGlowMesh.name = 'explosion_core_glow';
    coreGlowMesh.visible = false;
    scene.add(coreGlowMesh);

    const lensFlareGeo = new THREE.PlaneGeometry(900, 160); // extremely wide streak
    const lensFlareMat = new THREE.MeshBasicMaterial({
      map: horizontalFlareTex,

// --------------------------------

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
    coreGlowMesh.name = 'explosion_core_glow';
    coreGlowMesh.visible = false;
    scene.add(coreGlowMesh);

    const lensFlareGeo = new THREE.PlaneGeometry(900, 160); // extremely wide streak
    const lensFlareMat = new THREE.MeshBasicMaterial({
      map: horizontalFlareTex,
      transparent: true,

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
      blending: THREE.AdditiveBlending,

// --------------------------------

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
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,

// --------------------------------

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
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

// --------------------------------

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
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const lensFlareMesh = new THREE.Mesh(lensFlareGeo, lensFlareMat);

// --------------------------------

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
    lensFlareMesh.name = 'explosion_lens_flare';
    lensFlareMesh.visible = false;
    scene.add(lensFlareMesh);

    // Dynamic 3D Shockwave Rings (Expanding plasma field boundaries)
    const shockwaveGeo = new THREE.PlaneGeometry(160, 160);
    const shockwaveMat1 = new THREE.MeshBasicMaterial({

// --------------------------------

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
    lensFlareMesh.name = 'explosion_lens_flare';
    lensFlareMesh.visible = false;
    scene.add(lensFlareMesh);

    // Dynamic 3D Shockwave Rings (Expanding plasma field boundaries)
    const shockwaveGeo = new THREE.PlaneGeometry(160, 160);
    const shockwaveMat1 = new THREE.MeshBasicMaterial({
      map: shockwaveTex,

// --------------------------------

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
    lensFlareMesh.name = 'explosion_lens_flare';
    lensFlareMesh.visible = false;
    scene.add(lensFlareMesh);

    // Dynamic 3D Shockwave Rings (Expanding plasma field boundaries)
    const shockwaveGeo = new THREE.PlaneGeometry(160, 160);
    const shockwaveMat1 = new THREE.MeshBasicMaterial({
      map: shockwaveTex,
      transparent: true,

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
      blending: THREE.AdditiveBlending,

// --------------------------------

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
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,

// --------------------------------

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
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const shockwave1 = new THREE.Mesh(shockwaveGeo, shockwaveMat1);

// --------------------------------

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
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const shockwave1 = new THREE.Mesh(shockwaveGeo, shockwaveMat1);
    shockwave1.position.set(0, 0, -199.2);

// --------------------------------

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
    shockwave1.visible = false;
    scene.add(shockwave1);

    const shockwaveMat2 = new THREE.MeshBasicMaterial({
      map: shockwaveTex,
      transparent: true,
      opacity: 0,

// --------------------------------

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
    shockwave1.visible = false;
    scene.add(shockwave1);

    const shockwaveMat2 = new THREE.MeshBasicMaterial({
      map: shockwaveTex,
      transparent: true,
      opacity: 0,
      color: 0xffaa44, // Golden plasma tint

// --------------------------------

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
    shockwave1.visible = false;
    scene.add(shockwave1);

    const shockwaveMat2 = new THREE.MeshBasicMaterial({
      map: shockwaveTex,
      transparent: true,
      opacity: 0,
      color: 0xffaa44, // Golden plasma tint
      blending: THREE.AdditiveBlending,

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
      depthWrite: false,

// --------------------------------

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
      depthWrite: false,
    });

// --------------------------------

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
      depthWrite: false,
    });
    const shockwave2 = new THREE.Mesh(shockwaveGeo, shockwaveMat2);
    shockwave2.position.set(0, 0, -198.8);
    shockwave2.rotation.z = Math.PI / 3;

// --------------------------------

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
      depthWrite: false,
    });
    const shockwave2 = new THREE.Mesh(shockwaveGeo, shockwaveMat2);
    shockwave2.position.set(0, 0, -198.8);
    shockwave2.rotation.z = Math.PI / 3;
    shockwave2.name = 'explosion_shockwave_2';

// --------------------------------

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
    scene.add(shockwave2);

    // 2D. Vibrant Multi-layer Photorealistic Nebula Planes
    const nebulaTex1 = createNebulaTexture('violet');
    const nebulaTex2 = createNebulaTexture('orange');
    const nebulaTex3 = createNebulaTexture('cyan');


// --------------------------------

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
    scene.add(shockwave2);

    // 2D. Vibrant Multi-layer Photorealistic Nebula Planes
    const nebulaTex1 = createNebulaTexture('violet');
    const nebulaTex2 = createNebulaTexture('orange');
    const nebulaTex3 = createNebulaTexture('cyan');

    const nebulaPlaneGeo1 = new THREE.PlaneGeometry(350, 350);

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
      transparent: true,

// --------------------------------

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
      transparent: true,
      opacity: 0,

// --------------------------------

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
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const nebulaPlane1 = new THREE.Mesh(nebulaPlaneGeo1, nebulaPlaneMat1);
    nebulaPlane1.position.set(0, 0, -203.0);
    nebulaPlane1.name = 'nebula_plane_1';
    scene.add(nebulaPlane1);

    const nebulaPlaneGeo2 = new THREE.PlaneGeometry(310, 310);
    const nebulaPlaneMat2 = new THREE.MeshBasicMaterial({
      map: nebulaTex2,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const nebulaPlane2 = new THREE.Mesh(nebulaPlaneGeo2, nebulaPlaneMat2);

// --------------------------------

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
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const nebulaPlane1 = new THREE.Mesh(nebulaPlaneGeo1, nebulaPlaneMat1);
    nebulaPlane1.position.set(0, 0, -203.0);
    nebulaPlane1.name = 'nebula_plane_1';
    scene.add(nebulaPlane1);

    const nebulaPlaneGeo2 = new THREE.PlaneGeometry(310, 310);
    const nebulaPlaneMat2 = new THREE.MeshBasicMaterial({
      map: nebulaTex2,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const nebulaPlane2 = new THREE.Mesh(nebulaPlaneGeo2, nebulaPlaneMat2);
    nebulaPlane2.position.set(0, 0, -201.0);
    nebulaPlane2.rotation.z = Math.PI / 4;
    nebulaPlane2.name = 'nebula_plane_2';
    scene.add(nebulaPlane2);

    const nebulaPlaneGeo3 = new THREE.PlaneGeometry(270, 270);
    const nebulaPlaneMat3 = new THREE.MeshBasicMaterial({
      map: nebulaTex3,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const nebulaPlane3 = new THREE.Mesh(nebulaPlaneGeo3, nebulaPlaneMat3);

// --------------------------------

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
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const nebulaPlane1 = new THREE.Mesh(nebulaPlaneGeo1, nebulaPlaneMat1);
    nebulaPlane1.position.set(0, 0, -203.0);
    nebulaPlane1.name = 'nebula_plane_1';
    scene.add(nebulaPlane1);

    const nebulaPlaneGeo2 = new THREE.PlaneGeometry(310, 310);
    const nebulaPlaneMat2 = new THREE.MeshBasicMaterial({
      map: nebulaTex2,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const nebulaPlane2 = new THREE.Mesh(nebulaPlaneGeo2, nebulaPlaneMat2);
    nebulaPlane2.position.set(0, 0, -201.0);
    nebulaPlane2.rotation.z = Math.PI / 4;
    nebulaPlane2.name = 'nebula_plane_2';
    scene.add(nebulaPlane2);

    const nebulaPlaneGeo3 = new THREE.PlaneGeometry(270, 270);
    const nebulaPlaneMat3 = new THREE.MeshBasicMaterial({
      map: nebulaTex3,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const nebulaPlane3 = new THREE.Mesh(nebulaPlaneGeo3, nebulaPlaneMat3);
    nebulaPlane3.position.set(0, 0, -199.0);
    nebulaPlane3.rotation.z = -Math.PI / 3;
    nebulaPlane3.name = 'nebula_plane_3';
    scene.add(nebulaPlane3);

    // 3. Setup Flight Gates (Torus glowing portals)
    const gateGroup = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const ringGeom = new THREE.TorusGeometry(3.5, 0.04, 8, 36);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00f2ff),
        transparent: true,
        opacity: 0.15,
        wireframe: true,
      });
      const gateRing = new THREE.Mesh(ringGeom, ringMat);

// --------------------------------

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
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const nebulaPlane1 = new THREE.Mesh(nebulaPlaneGeo1, nebulaPlaneMat1);
    nebulaPlane1.position.set(0, 0, -203.0);
    nebulaPlane1.name = 'nebula_plane_1';
    scene.add(nebulaPlane1);

    const nebulaPlaneGeo2 = new THREE.PlaneGeometry(310, 310);
    const nebulaPlaneMat2 = new THREE.MeshBasicMaterial({
      map: nebulaTex2,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const nebulaPlane2 = new THREE.Mesh(nebulaPlaneGeo2, nebulaPlaneMat2);
    nebulaPlane2.position.set(0, 0, -201.0);
    nebulaPlane2.rotation.z = Math.PI / 4;
    nebulaPlane2.name = 'nebula_plane_2';
    scene.add(nebulaPlane2);

    const nebulaPlaneGeo3 = new THREE.PlaneGeometry(270, 270);
    const nebulaPlaneMat3 = new THREE.MeshBasicMaterial({
      map: nebulaTex3,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const nebulaPlane3 = new THREE.Mesh(nebulaPlaneGeo3, nebulaPlaneMat3);
    nebulaPlane3.position.set(0, 0, -199.0);
    nebulaPlane3.rotation.z = -Math.PI / 3;
    nebulaPlane3.name = 'nebula_plane_3';
    scene.add(nebulaPlane3);

    // 3. Setup Flight Gates (Torus glowing portals)
    const gateGroup = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const ringGeom = new THREE.TorusGeometry(3.5, 0.04, 8, 36);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(0x00f2ff),
        transparent: true,
        opacity: 0.15,
        wireframe: true,
      });
      const gateRing = new THREE.Mesh(ringGeom, ringMat);
      // Place gates sequentially down Z axis
      gateRing.position.set(0, 0, -30 * (i + 1));
      gateRing.name = `gate_${i + 1}`;
      gateGroup.add(gateRing);
    }
    scene.add(gateGroup);
    gateMeshRef.current = gateGroup;

    // 4. Setup Asteroids (Endless flight asteroid belt with high-resolution photorealistic boulders)
    const asteroidsList: THREE.Mesh[] = [];
    
    // Asteroid base colors (dark carbonaceous, basalt grey (magnetite/iron), iron copper ore, interstellar deep blue, dust silver-slate)
    const baseColors = [0x19171b, 0x302a28, 0x141b24, 0x212121, 0x29221f, 0x1f222e];
    
    // Create 48 optimized procedural asteroids with extreme shape variations
    for (let i = 0; i < 48; i++) {

// --------------------------------

      (err) => {
        if (!isMounted) return;
        addTelemetryLog('DIAG_WARN: logo7.glb asset missing. Activating procedural Quantum crystalline Core.');
        
        logoWidthRef.current = 4.6; // Width of orbiting satellite ring
        // Promote core group to acts as Logo!
        logoModelRef.current = coreGroup;
        setLoadingProgress(100);
      }
    );

    // Set up Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        renderer.setSize(width, height);
        camera.aspect = height > 0 ? (width / height) : 1;
        camera.updateProjectionMatrix();
      }
    });
    resizeObserver.observe(containerRef.current);

    // Frame Loop
    let lastTime = performance.now();
    let frameId: number;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const now = performance.now();
      let delta = (now - lastTime) * 0.001;
      // Cap delta limit to avoid movement/physics coordinate explosions when tabs are suspended
      if (isNaN(delta) || delta < 0 || delta > 0.1) {
        delta = 0.016; // 60 FPS fallback
      }
      lastTime = now;

      const currentPhase = phaseRef.current;
      const currentOptic = opticModeRef.current;
      const currentFilter = filterEffectRef.current;
      const HUDColorHex = colorRef.current;

      const activeColor = new THREE.Color(HUDColorHex);

      // Dynamic pilot search spotlight controller
      if (shipSpotlightRef.current && spotlightConeRef.current) {
        const sActive = spotlightActiveRef.current;
        const sIntensity = spotlightIntensityRef.current;
        const sColor = spotlightColorRef.current;
        const sAngle = spotlightAngleRef.current;

        shipSpotlightRef.current.visible = sActive;
        spotlightConeRef.current.visible = sActive;

        if (sActive) {
          const colorObj = new THREE.Color(sColor);
          shipSpotlightRef.current.color = colorObj;

          const coneMesh = spotlightConeRef.current;
          const coneMat = coneMesh.material as any;
          if (coneMat) {
            coneMat.color = colorObj;
            coneMat.opacity = Math.min(0.98, (sIntensity / 12) * 1.55); // Highly dense and radiant volumetric stardust scatter glow
          }

          // Cinematic pilot search spotlight with tightened focus beam (offset raking angles prevent details from washing out)
          const tightAngle = sAngle * 0.38; // Tighten the light cone angle for a focused spotlight beam
          shipSpotlightRef.current.intensity = sIntensity * 1200.0; // Calibrated intensity to reveal ultra-fine relief cracks without washout
          shipSpotlightRef.current.angle = tightAngle;
          
          // Re-scale volumetric cone diameter according to the tightened spotlight angle
          const tangent = Math.tan(tightAngle);
          const radiusAtEnd = 60 * tangent;
          coneMesh.scale.set(radiusAtEnd / 8, radiusAtEnd / 8, 1);
        }
      }

      // Sweep lights slowly to simulate drifting in deep space with shifting stellar reflections
      keyLight.position.set(
        -80 + Math.sin(now * 0.00015) * 6,
        60 + Math.cos(now * 0.0001) * 4,
        -40 + Math.sin(now * 0.00012) * 5
      );
      fillLight.position.x = -6 + Math.cos(now * 0.0005) * 3;
      fillLight.position.y = 3 + Math.sin(now * 0.0007) * 2;

      // Handle custom optic styling
      if (currentOptic === 'BIO_THERM') {
        scene.background = new THREE.Color(0x0a0000);
        ambientLight.color.setHex(0xff3300);
        ambientLight.intensity = 0.08;
        keyLight.color.setHex(0xffaa00);
        keyLight.intensity = 15.0;
        fillLight.color.setHex(0xff3300);
        fillLight.intensity = 0.5;
        rimLight.color.setHex(0x551100);
        rimLight.intensity = 0.5;
      } else if (currentOptic === 'ECHO_PULSE') {
        scene.background = new THREE.Color(0x000208);
        ambientLight.color.setHex(0x0055ff);
        ambientLight.intensity = 0.05;
        keyLight.color.setHex(0x00ffff);
        keyLight.intensity = 18.0;
        fillLight.color.setHex(0x0055ff);
        fillLight.intensity = 0.6;
        rimLight.color.setHex(0x002244);
        rimLight.intensity = 0.8;
      } else if (currentOptic === 'VOID_DRIVE') {
        scene.background = new THREE.Color(0xffffff);
        ambientLight.color.setHex(0x000000);
        ambientLight.intensity = 0.0;

// --------------------------------

        // Handle Active Pilot Ship Directional Maneuvering Controls (WASD / Arrows) (Damped Physics)
        const kp = keysPressedRef.current;
        const steerStrength = 4.5;
        if (currentPhase === 'FLIGHT') {
          if (kp['KeyA'] || kp['ArrowLeft']) shipVelocityRef.current.x -= steerStrength * delta;
          if (kp['KeyD'] || kp['ArrowRight']) shipVelocityRef.current.x += steerStrength * delta;
          if (kp['KeyW'] || kp['ArrowUp']) shipVelocityRef.current.y += steerStrength * delta;
          if (kp['KeyS'] || kp['ArrowDown']) shipVelocityRef.current.y -= steerStrength * delta;
        }
        
        // Decelerating drag friction multiplier
        shipVelocityRef.current.multiplyScalar(0.95);

        // Smooth physical head-swivel & banking tilting visual feedback based on ship directions velocity
        camera.position.set(0, 0, 0);
        camera.rotation.set(0, 0, 0);
        
        camera.rotation.z = -shipVelocityRef.current.x * 0.12; // Bank Roll
        camera.rotation.y = -shipVelocityRef.current.x * 0.08; // Yaw swivel
        camera.rotation.x = shipVelocityRef.current.y * 0.08;  // Pitch tilt
        
        const vel = currentPhase === 'BOOT' ? 950 : telemetryRef.current.velocity;
        
        // Unified 3D depth-accurate space starfield parallax with continuous flight forward velocity
        const pos = starGeometry.attributes.position;
        // Determine the forward flight starlight speed
        let starZSpeed = 0.04; // default slight majestic forward cruise drift
        if (currentPhase === 'BOOT') {
          starZSpeed = (vel / 1000) * 1.6;
        } else if (currentPhase === 'INIT') {
          // Slowly fly forward during cinematic timeline intro before explosion
          starZSpeed = 0.12;
        } else if (currentPhase === 'FLIGHT') {
          // Active space flight speed based on velocity
          starZSpeed = 0.08 + (telemetryRef.current.velocity / 1000) * 0.95;
        }

        const steerX = shipVelocityRef.current.x;
        const steerY = shipVelocityRef.current.y;

        for (let i = 2; i < starCount * 3; i += 3) {
          // 1. Z forward distance incrementation
          pos.array[i] += starZSpeed;

          // 2. Parallax scale factor based on individual depth:
          // Range depth coordinate is -160 to 14.
          const zDistance = pos.array[i];
          const depthT = (zDistance - (-160)) / (14 - (-160)); // 0 = extremely far away, 1 = right in front of camera
          const parallaxFactor = 0.015 + 1.25 * Math.pow(Math.max(0, Math.min(1, depthT)), 1.5);

          // 3. Horizontal and vertical responsive drifting relative to pilot maneuvers
          if (steerX !== 0) {
            pos.array[i - 2] -= steerX * delta * 5.8 * parallaxFactor;
          }
          if (steerY !== 0) {
            pos.array[i - 1] -= steerY * delta * 5.8 * parallaxFactor;
          }

          // 4. Wrap stars: reset far back if they fly behind camera
          if (pos.array[i] > 14) {
            pos.array[i] = -160; // reset to back
            pos.array[i - 1] = (Math.random() - 0.5) * 100;
            pos.array[i - 2] = (Math.random() - 0.5) * 110;
          }

          // Horizontal wraps boundary bounds
          if (pos.array[i - 2] > 115) {
            pos.array[i - 2] = -115;
          }
          if (pos.array[i - 2] < -115) {
            pos.array[i - 2] = 115;
          }

          // Vertical wraps boundary bounds
          if (pos.array[i - 1] > 95) {
            pos.array[i - 1] = -95;
          }
          if (pos.array[i - 1] < -95) {
            pos.array[i - 1] = 95;
          }
        }
        pos.needsUpdate = true;

        // Dynamic, responsive warp/hyperspace lines update
        if (warpLinesRef.current) {
          const warpGeom = warpLinesRef.current.geometry;
          const warpPos = warpGeom.attributes.position;
          
          // Calculate target trial speed and streak stretch length based on current velocity
          const currentVel = currentPhase === 'BOOT' ? 4800 : telemetryRef.current.velocity;
          
          // Fade in hyperspace lines when accelerating or during high warp vectors (above baseline cruise: 1200)
          if (warpLinesRef.current.material instanceof THREE.LineBasicMaterial) {
            const targetOpacity = currentVel > 1250 ? Math.min(0.95, (currentVel - 1250) / 1200) : 0.0;
            warpLinesRef.current.material.opacity += (targetOpacity - warpLinesRef.current.material.opacity) * 0.1;
          }

          // Motion translation speed along the Z axis
          const trailSpeed = 0.5 + (currentVel / 1000) * 3.5;
          const streakFactor = 0.3 + (currentVel / 1000) * 8.5; // Stretches proportionally to velocity

          for (let i = 0; i < 800; i++) {
            const idx = i * 2 * 3; // segment coordinate start
            
            // 1. Progress the head of the particle
            warpPos.array[idx + 2] += trailSpeed;
            
            // 2. Align the tail matching head but stretched backwards along Z
            warpPos.array[idx + 5] = warpPos.array[idx + 2] - streakFactor;


// --------------------------------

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
              logoZ = -200;
            }
            logoModelRef.current.position.z = logoZ;

            let s = logoScaleRef.current;
            if (isNaN(s) || !isFinite(s) || s < 0) {
              s = 0.001;
            }
            logoModelRef.current.scale.set(s, s, s);


// --------------------------------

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
              logoZ = -200;
            }
            logoModelRef.current.position.z = logoZ;

            let s = logoScaleRef.current;
            if (isNaN(s) || !isFinite(s) || s < 0) {
              s = 0.001;
            }
            logoModelRef.current.scale.set(s, s, s);

            let heat = logoHeatRef.current;

// --------------------------------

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

          Math.sin(now * 0.001) * 0.8,
          Math.cos(now * 0.0012) * 0.4,
          2 + Math.cos(now * 0.0008) * 0.5
        );
        camera.lookAt(coreGroup.position);
      }

      renderer.render(scene, camera);
    };
    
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

// --------------------------------

          Math.cos(now * 0.0012) * 0.4,
          2 + Math.cos(now * 0.0008) * 0.5
        );
        camera.lookAt(coreGroup.position);
      }

      renderer.render(scene, camera);
    };
    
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

// --------------------------------

          2 + Math.cos(now * 0.0008) * 0.5
        );
        camera.lookAt(coreGroup.position);
      }

      renderer.render(scene, camera);
    };
    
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
    

// --------------------------------

        );
        camera.lookAt(coreGroup.position);
      }

      renderer.render(scene, camera);
    };
    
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

// --------------------------------

        camera.lookAt(coreGroup.position);
      }

      renderer.render(scene, camera);
    };
    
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

// --------------------------------

      }

      renderer.render(scene, camera);
    };
    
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

// --------------------------------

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

    const nebPlane1 = scene?.getObjectByName('nebula_plane_1') as THREE.Mesh | undefined;
    const nebPlane2 = scene?.getObjectByName('nebula_plane_2') as THREE.Mesh | undefined;
    const nebPlane3 = scene?.getObjectByName('nebula_plane_3') as THREE.Mesh | undefined;

    if (nebPlane1 && nebPlane1.material instanceof THREE.Material) {
      nebPlane1.material.opacity = 0;
    }
    if (nebPlane2 && nebPlane2.material instanceof THREE.Material) {
      nebPlane2.material.opacity = 0;
    }
    if (nebPlane3 && nebPlane3.material instanceof THREE.Material) {
      nebPlane3.material.opacity = 0;
    }

    // Build timeline using GSAP
    const tl = gsap.timeline({
      onUpdate: () => {
        // Track visual countdown
        const timeElapsed = tl.time();
        setCinematicRemaining(Math.max(0, Math.ceil(16 - timeElapsed)));
      },
      onComplete: () => {
        setSkipTimerVisible(false);
        addTelemetryLog('CINEMATIC INTRO CONCLUDED. QUANTUM SYSTEMS PRIMED & READY.');

// --------------------------------

        addTelemetryLog('CINEMATIC INTRO CONCLUDED. QUANTUM SYSTEMS PRIMED & READY.');
        setPhase('FLIGHT');
      }
    });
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

// --------------------------------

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
          gsap.to(shockwave1.scale, {
            x: 8.5,
            y: 8.5,
            duration: 3.5,
            ease: 'power3.out',
            onComplete: () => { shockwave1.visible = false; }
          });
          gsap.to(mat, {
            opacity: 0,

// --------------------------------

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

// --------------------------------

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
          mat.opacity = 1.0;

// --------------------------------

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
          mat.opacity = 1.0;
          lensFlare.visible = true;

// --------------------------------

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
          mat.opacity = 1.0;
          lensFlare.visible = true;


// --------------------------------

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
          mat.opacity = 1.0;
          lensFlare.visible = true;

          gsap.to(lensFlare.scale, {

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
      duration: 5.2,
      ease: 'power2.inOut',
    }, 7.1);

    // Dynamic physical spin-down decay: spins fast-counterclockwise initially, then settles into slow rotation
    logoSpinSpeedRef.current = -15.0; 
    tl.to(logoSpinSpeedRef, {
      current: -0.15, // settles down to a slow, majestic, continuous counterclockwise drift
      duration: 8.0,
      ease: 'power3.out',
    }, 7.0);

    // Layered volumetric nebula gaseous cloud fades synced tightly to the main timeline

// --------------------------------

            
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
      duration: 5.2,
      ease: 'power2.inOut',
    }, 7.1);

    // Dynamic physical spin-down decay: spins fast-counterclockwise initially, then settles into slow rotation
    logoSpinSpeedRef.current = -15.0; 
    tl.to(logoSpinSpeedRef, {
      current: -0.15, // settles down to a slow, majestic, continuous counterclockwise drift
      duration: 8.0,
      ease: 'power3.out',
    }, 7.0);

    // Layered volumetric nebula gaseous cloud fades synced tightly to the main timeline
    if (nebPlane1 && nebPlane1.material) {
      tl.to(nebPlane1.material, {

// --------------------------------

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
      duration: 5.2,
      ease: 'power2.inOut',
    }, 7.1);

    // Dynamic physical spin-down decay: spins fast-counterclockwise initially, then settles into slow rotation
    logoSpinSpeedRef.current = -15.0; 
    tl.to(logoSpinSpeedRef, {
      current: -0.15, // settles down to a slow, majestic, continuous counterclockwise drift
      duration: 8.0,
      ease: 'power3.out',
    }, 7.0);

    // Layered volumetric nebula gaseous cloud fades synced tightly to the main timeline
    if (nebPlane1 && nebPlane1.material) {
      tl.to(nebPlane1.material, {
        opacity: 0.95,

// --------------------------------

    logoSpinSpeedRef.current = -15.0; 
    tl.to(logoSpinSpeedRef, {
      current: -0.15, // settles down to a slow, majestic, continuous counterclockwise drift
      duration: 8.0,
      ease: 'power3.out',
    }, 7.0);

    // Layered volumetric nebula gaseous cloud fades synced tightly to the main timeline
    if (nebPlane1 && nebPlane1.material) {
      tl.to(nebPlane1.material, {
        opacity: 0.95,
        duration: 4.8,
        ease: 'sine.inOut',
      }, 7.0);
    }
    if (nebPlane2 && nebPlane2.material) {
      tl.to(nebPlane2.material, {
        opacity: 0.85,
        duration: 5.5,
        ease: 'sine.inOut',
      }, 7.0);
    }
    if (nebPlane3 && nebPlane3.material) {
      tl.to(nebPlane3.material, {
        opacity: 0.75,
        duration: 6.2,
        ease: 'sine.inOut',
      }, 7.0);
    }

    // 8.5s: SAVANT logo / core emerge sequence when the explosion clears!
    tl.call(() => {
      addTelemetryLog('DIAGNOSTICS: COMPILING QUANTUM VECTOR... SAVANT CORE ONLINE');
      playDiagnosticBlip(920, 0.12);
      
      // Halo corona aura backing to highlight the physical 3D steel of the logo
      if (scene) {
        const coreGlow = scene.getObjectByName('explosion_core_glow') as THREE.Mesh;
        if (coreGlow && coreGlow.material instanceof THREE.MeshBasicMaterial) {
          coreGlow.scale.set(2.4, 2.4, 1.0);
          coreGlow.material.opacity = 0;
          coreGlow.visible = true;
          gsap.to(coreGlow.material, {
            opacity: 0.72,
            duration: 2.5,
            ease: 'sine.out',
          });
        }
      }
    }, [], 8.5);

    // 9.5-15s: Camera Approach to Logo with perfect dynamic padding framing
    tl.to(camera.position, {
      z: clampedCameraZ,
      y: 0,
      duration: 5.5,
      ease: 'power2.inOut',
    }, 9.5);

    tl.to(camera, {
      fov: 34,
      duration: 4.5,
      ease: 'power2.inOut',
      onUpdate: () => camera.updateProjectionMatrix(),
    }, 10.5);

    // 16s: Complete Ready State Buffer
    tl.to({}, { duration: 1 }, 15);

    return () => {
      if (cinematicTimelineRef.current) {
        cinematicTimelineRef.current.kill();
      }
    };
  }, [phase, addTelemetryLog, playWarpWhoosh, playDiagnosticBlip, triggerScreenShake]);

  // Handle skip action immediately
  const handleSkipIntro = () => {
    if (cinematicTimelineRef.current) {
      cinematicTimelineRef.current.progress(1); // Jump right to 100% complete
      setSkipTimerVisible(false);
      addTelemetryLog('SYSTEM OVERRIDE: CINEMATIC SKIPPED BY PILOT');
      playDiagnosticBlip(450, 0.2);
    }
  };

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full bg-black overflow-hidden z-0 select-none">
      <canvas ref={canvasRef} className="block w-full h-full" />
      
      {/* Skip Button HUD Overlay */}
      {phase === 'INIT' && skipTimerVisible && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 font-mono tracking-tight text-center pointer-events-auto">
          <p className="text-[10px] text-[#00f2ff]/60 uppercase tracking-widest animate-pulse">
            CALIBRATING VECTOR COCKPIT HUD... {cinematicRemaining}S
          </p>
          <button
            id="skip-intro-btn"
            onClick={handleSkipIntro}
            className="px-4 py-1.5 bg-black/80 border border-zinc-800 text-zinc-400 text-[10px] uppercase tracking-wider rounded-md hover:border-[#00f2ff]/60 hover:text-[#00f2ff] hover:shadow-[0_0_10px_rgba(0,242,255,0.2)] transition cursor-pointer active:scale-95 flex items-center gap-1.5"
          >
            SKIP_SEQUENCE
          </button>
        </div>
      )}

      {/* Ready state: Initialize Cockpit button appeared after cinematic intro finishes */}
      {phase === 'INIT' && !skipTimerVisible && (
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10 font-mono tracking-tight text-center pointer-events-auto">
          <p className="text-[10px] text-[#00f2ff] tracking-widest uppercase animate-pulse font-extrabold pb-1">

// --------------------------------

    // Layered volumetric nebula gaseous cloud fades synced tightly to the main timeline
    if (nebPlane1 && nebPlane1.material) {
      tl.to(nebPlane1.material, {
        opacity: 0.95,
        duration: 4.8,
        ease: 'sine.inOut',
      }, 7.0);
    }
    if (nebPlane2 && nebPlane2.material) {
      tl.to(nebPlane2.material, {
        opacity: 0.85,
        duration: 5.5,
        ease: 'sine.inOut',
      }, 7.0);
    }
    if (nebPlane3 && nebPlane3.material) {
      tl.to(nebPlane3.material, {
        opacity: 0.75,
        duration: 6.2,
        ease: 'sine.inOut',
      }, 7.0);
    }

    // 8.5s: SAVANT logo / core emerge sequence when the explosion clears!
    tl.call(() => {
      addTelemetryLog('DIAGNOSTICS: COMPILING QUANTUM VECTOR... SAVANT CORE ONLINE');
      playDiagnosticBlip(920, 0.12);
      
      // Halo corona aura backing to highlight the physical 3D steel of the logo
      if (scene) {
        const coreGlow = scene.getObjectByName('explosion_core_glow') as THREE.Mesh;
        if (coreGlow && coreGlow.material instanceof THREE.MeshBasicMaterial) {
          coreGlow.scale.set(2.4, 2.4, 1.0);
          coreGlow.material.opacity = 0;
          coreGlow.visible = true;
          gsap.to(coreGlow.material, {
            opacity: 0.72,
            duration: 2.5,
            ease: 'sine.out',
          });
        }
      }
    }, [], 8.5);

    // 9.5-15s: Camera Approach to Logo with perfect dynamic padding framing
    tl.to(camera.position, {
      z: clampedCameraZ,
      y: 0,
      duration: 5.5,
      ease: 'power2.inOut',
    }, 9.5);

    tl.to(camera, {
      fov: 34,
      duration: 4.5,
      ease: 'power2.inOut',
      onUpdate: () => camera.updateProjectionMatrix(),
    }, 10.5);

    // 16s: Complete Ready State Buffer
    tl.to({}, { duration: 1 }, 15);

    return () => {
      if (cinematicTimelineRef.current) {
        cinematicTimelineRef.current.kill();
      }
    };
  }, [phase, addTelemetryLog, playWarpWhoosh, playDiagnosticBlip, triggerScreenShake]);

  // Handle skip action immediately
  const handleSkipIntro = () => {
    if (cinematicTimelineRef.current) {
      cinematicTimelineRef.current.progress(1); // Jump right to 100% complete
      setSkipTimerVisible(false);
      addTelemetryLog('SYSTEM OVERRIDE: CINEMATIC SKIPPED BY PILOT');
      playDiagnosticBlip(450, 0.2);
    }
  };

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full bg-black overflow-hidden z-0 select-none">
      <canvas ref={canvasRef} className="block w-full h-full" />
      
      {/* Skip Button HUD Overlay */}
      {phase === 'INIT' && skipTimerVisible && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 font-mono tracking-tight text-center pointer-events-auto">
          <p className="text-[10px] text-[#00f2ff]/60 uppercase tracking-widest animate-pulse">
            CALIBRATING VECTOR COCKPIT HUD... {cinematicRemaining}S
          </p>
          <button
            id="skip-intro-btn"
            onClick={handleSkipIntro}
            className="px-4 py-1.5 bg-black/80 border border-zinc-800 text-zinc-400 text-[10px] uppercase tracking-wider rounded-md hover:border-[#00f2ff]/60 hover:text-[#00f2ff] hover:shadow-[0_0_10px_rgba(0,242,255,0.2)] transition cursor-pointer active:scale-95 flex items-center gap-1.5"
          >
            SKIP_SEQUENCE
          </button>
        </div>
      )}

      {/* Ready state: Initialize Cockpit button appeared after cinematic intro finishes */}
      {phase === 'INIT' && !skipTimerVisible && (
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10 font-mono tracking-tight text-center pointer-events-auto">
          <p className="text-[10px] text-[#00f2ff] tracking-widest uppercase animate-pulse font-extrabold pb-1">
            COCKPIT_CALIBRATED_NOMINAL // READY_TO_RUN
          </p>
          <button
            id="initialize-cockpit-trigger-btn"
            onClick={() => {
              playWarpWhoosh();
              setPhase('BOOT');

// --------------------------------
