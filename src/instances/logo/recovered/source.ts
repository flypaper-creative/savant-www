
  const { playWarpWhoosh, playPassagePulse, playDiagnosticBlip } = useAudio();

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

// --------------------------------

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
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Beautiful high-fidelity soft shadows
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

// --------------------------------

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
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Beautiful high-fidelity soft shadows
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    sceneRef.current = scene;

// --------------------------------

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
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Beautiful high-fidelity soft shadows
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    sceneRef.current = scene;


// --------------------------------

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
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Beautiful high-fidelity soft shadows
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    sceneRef.current = scene;

    // Camera

// --------------------------------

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
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Beautiful high-fidelity soft shadows
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(

// --------------------------------

    });
    const outerCore = new THREE.Mesh(outerGeom, outerMat);
    coreGroup.add(outerCore);

    // Inner core sphere - Thermodynamic plasma node
    const innerGeom = new THREE.IcosahedronGeometry(0.8, 0);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,
      metalness: 1.0,
      roughness: 0.05,
      emissive: 0xff4c00,               // Molten magma orange internal heat bleed
      emissiveIntensity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.01,
      ior: 1.6,
    });
    const innerCore = new THREE.Mesh(innerGeom, innerMat);
    coreGroup.add(innerCore);

    // Orbiting sat rings
    const satGeom = new THREE.TorusGeometry(2.3, 0.02, 6, 24);
    const satRing = new THREE.Mesh(satGeom, outerMat);
    satRing.rotation.x = Math.PI / 4;
    coreGroup.add(satRing);

    coreGroup.position.set(0, 0, -200);
    coreGroup.visible = false;
    scene.add(coreGroup);
    coreMeshRef.current = coreGroup;

    // 6. Attempt to Load Savant logo (gltf / glb)
    const loader = new GLTFLoader();
    addTelemetryLog('PROMPT: ATTEMPTING TO RESOLVE SAVANT GLB ASSETS...');
    
    loader.load(
      '/assets/logo7/logo7.glb',
      (gltf) => {
        if (!isMounted) return;
        const wrapper = new THREE.Group();
        wrapper.position.set(0, 0, -200);
        
        // Compute bounding box to perfectly auto-center the logo at its local pivot point
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const center = new THREE.Vector3();
        box.getCenter(center);
        
        // Save raw bounding width of the original object
        const sizeVec = new THREE.Vector3();
        box.getSize(sizeVec);
        logoWidthRef.current = Math.max(1.0, sizeVec.x);
        
        // Shift model scene relative to local pivot to center it
        gltf.scene.position.sub(center);
        wrapper.add(gltf.scene);
        
        wrapper.scale.set(0.01, 0.01, 0.01);
        
        // Enhance materials by making them highly reflective, glossy, and realistic, while preserving the model's actual colors and textures
        gltf.scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            
            // Apply deluxe, master-quality photorealistic black chrome with embedded internal illumination
            child.material = new THREE.MeshPhysicalMaterial({
              color: new THREE.Color(0x030305),        // Highly polished black chrome body carapace
              metalness: 1.0,                         // Complete mirror metallic reflection
              roughness: 0.03,                        // Near zero abrasion friction highlights
              emissive: new THREE.Color(0x00f2ff),     // Deep electric cobalt inner glow
              emissiveIntensity: 0.8,                 // High radiance from inside
              clearcoat: 1.0,                         // Glossy automotive lacquer layer
              clearcoatRoughness: 0.01,               // Flawless, sharp reflection highlights
              ior: 1.62,                              // High index of refraction for dramatic screen reflections
              reflectivity: 1.0,
            });
          }
        });

        wrapper.visible = false;
        scene.add(wrapper);
        logoModelRef.current = wrapper;
        addTelemetryLog('ASSET RESOLUTION CODE 200: SAVANT LOGO GLB LOADED SUCCESSFULLY');
        setLoadingProgress(100);
      },
      (xhr) => {
        if (!isMounted) return;
        if (xhr.total > 0) {
          const progress = Math.round((xhr.loaded / xhr.total) * 100);
          setLoadingProgress(Math.min(99, progress));
        }
      },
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

// --------------------------------

    const innerGeom = new THREE.IcosahedronGeometry(0.8, 0);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,
      metalness: 1.0,
      roughness: 0.05,
      emissive: 0xff4c00,               // Molten magma orange internal heat bleed
      emissiveIntensity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.01,
      ior: 1.6,
    });
    const innerCore = new THREE.Mesh(innerGeom, innerMat);
    coreGroup.add(innerCore);

    // Orbiting sat rings
    const satGeom = new THREE.TorusGeometry(2.3, 0.02, 6, 24);
    const satRing = new THREE.Mesh(satGeom, outerMat);
    satRing.rotation.x = Math.PI / 4;
    coreGroup.add(satRing);

    coreGroup.position.set(0, 0, -200);
    coreGroup.visible = false;
    scene.add(coreGroup);
    coreMeshRef.current = coreGroup;

    // 6. Attempt to Load Savant logo (gltf / glb)
    const loader = new GLTFLoader();
    addTelemetryLog('PROMPT: ATTEMPTING TO RESOLVE SAVANT GLB ASSETS...');
    
    loader.load(
      '/assets/logo7/logo7.glb',
      (gltf) => {
        if (!isMounted) return;
        const wrapper = new THREE.Group();
        wrapper.position.set(0, 0, -200);
        
        // Compute bounding box to perfectly auto-center the logo at its local pivot point
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const center = new THREE.Vector3();
        box.getCenter(center);
        
        // Save raw bounding width of the original object
        const sizeVec = new THREE.Vector3();
        box.getSize(sizeVec);
        logoWidthRef.current = Math.max(1.0, sizeVec.x);
        
        // Shift model scene relative to local pivot to center it
        gltf.scene.position.sub(center);
        wrapper.add(gltf.scene);
        
        wrapper.scale.set(0.01, 0.01, 0.01);
        
        // Enhance materials by making them highly reflective, glossy, and realistic, while preserving the model's actual colors and textures
        gltf.scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            
            // Apply deluxe, master-quality photorealistic black chrome with embedded internal illumination
            child.material = new THREE.MeshPhysicalMaterial({
              color: new THREE.Color(0x030305),        // Highly polished black chrome body carapace
              metalness: 1.0,                         // Complete mirror metallic reflection
              roughness: 0.03,                        // Near zero abrasion friction highlights
              emissive: new THREE.Color(0x00f2ff),     // Deep electric cobalt inner glow
              emissiveIntensity: 0.8,                 // High radiance from inside
              clearcoat: 1.0,                         // Glossy automotive lacquer layer
              clearcoatRoughness: 0.01,               // Flawless, sharp reflection highlights
              ior: 1.62,                              // High index of refraction for dramatic screen reflections
              reflectivity: 1.0,
            });
          }
        });

        wrapper.visible = false;
        scene.add(wrapper);
        logoModelRef.current = wrapper;
        addTelemetryLog('ASSET RESOLUTION CODE 200: SAVANT LOGO GLB LOADED SUCCESSFULLY');
        setLoadingProgress(100);
      },
      (xhr) => {
        if (!isMounted) return;
        if (xhr.total > 0) {
          const progress = Math.round((xhr.loaded / xhr.total) * 100);
          setLoadingProgress(Math.min(99, progress));
        }
      },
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

// --------------------------------

      emissiveIntensity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.01,
      ior: 1.6,
    });
    const innerCore = new THREE.Mesh(innerGeom, innerMat);
    coreGroup.add(innerCore);

    // Orbiting sat rings
    const satGeom = new THREE.TorusGeometry(2.3, 0.02, 6, 24);
    const satRing = new THREE.Mesh(satGeom, outerMat);
    satRing.rotation.x = Math.PI / 4;
    coreGroup.add(satRing);

    coreGroup.position.set(0, 0, -200);
    coreGroup.visible = false;
    scene.add(coreGroup);
    coreMeshRef.current = coreGroup;

    // 6. Attempt to Load Savant logo (gltf / glb)
    const loader = new GLTFLoader();
    addTelemetryLog('PROMPT: ATTEMPTING TO RESOLVE SAVANT GLB ASSETS...');
    
    loader.load(
      '/assets/logo7/logo7.glb',
      (gltf) => {
        if (!isMounted) return;
        const wrapper = new THREE.Group();
        wrapper.position.set(0, 0, -200);
        
        // Compute bounding box to perfectly auto-center the logo at its local pivot point
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const center = new THREE.Vector3();
        box.getCenter(center);
        
        // Save raw bounding width of the original object
        const sizeVec = new THREE.Vector3();
        box.getSize(sizeVec);
        logoWidthRef.current = Math.max(1.0, sizeVec.x);
        
        // Shift model scene relative to local pivot to center it
        gltf.scene.position.sub(center);
        wrapper.add(gltf.scene);
        
        wrapper.scale.set(0.01, 0.01, 0.01);
        
        // Enhance materials by making them highly reflective, glossy, and realistic, while preserving the model's actual colors and textures
        gltf.scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            
            // Apply deluxe, master-quality photorealistic black chrome with embedded internal illumination
            child.material = new THREE.MeshPhysicalMaterial({
              color: new THREE.Color(0x030305),        // Highly polished black chrome body carapace
              metalness: 1.0,                         // Complete mirror metallic reflection
              roughness: 0.03,                        // Near zero abrasion friction highlights
              emissive: new THREE.Color(0x00f2ff),     // Deep electric cobalt inner glow
              emissiveIntensity: 0.8,                 // High radiance from inside
              clearcoat: 1.0,                         // Glossy automotive lacquer layer
              clearcoatRoughness: 0.01,               // Flawless, sharp reflection highlights
              ior: 1.62,                              // High index of refraction for dramatic screen reflections
              reflectivity: 1.0,
            });
          }
        });

        wrapper.visible = false;
        scene.add(wrapper);
        logoModelRef.current = wrapper;
        addTelemetryLog('ASSET RESOLUTION CODE 200: SAVANT LOGO GLB LOADED SUCCESSFULLY');
        setLoadingProgress(100);
      },
      (xhr) => {
        if (!isMounted) return;
        if (xhr.total > 0) {
          const progress = Math.round((xhr.loaded / xhr.total) * 100);
          setLoadingProgress(Math.min(99, progress));
        }
      },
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

// --------------------------------

    // Orbiting sat rings
    const satGeom = new THREE.TorusGeometry(2.3, 0.02, 6, 24);
    const satRing = new THREE.Mesh(satGeom, outerMat);
    satRing.rotation.x = Math.PI / 4;
    coreGroup.add(satRing);

    coreGroup.position.set(0, 0, -200);
    coreGroup.visible = false;
    scene.add(coreGroup);
    coreMeshRef.current = coreGroup;

    // 6. Attempt to Load Savant logo (gltf / glb)
    const loader = new GLTFLoader();
    addTelemetryLog('PROMPT: ATTEMPTING TO RESOLVE SAVANT GLB ASSETS...');
    
    loader.load(
      '/assets/logo7/logo7.glb',
      (gltf) => {
        if (!isMounted) return;
        const wrapper = new THREE.Group();
        wrapper.position.set(0, 0, -200);
        
        // Compute bounding box to perfectly auto-center the logo at its local pivot point
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const center = new THREE.Vector3();
        box.getCenter(center);
        
        // Save raw bounding width of the original object
        const sizeVec = new THREE.Vector3();
        box.getSize(sizeVec);
        logoWidthRef.current = Math.max(1.0, sizeVec.x);
        
        // Shift model scene relative to local pivot to center it
        gltf.scene.position.sub(center);
        wrapper.add(gltf.scene);
        
        wrapper.scale.set(0.01, 0.01, 0.01);
        
        // Enhance materials by making them highly reflective, glossy, and realistic, while preserving the model's actual colors and textures
        gltf.scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            
            // Apply deluxe, master-quality photorealistic black chrome with embedded internal illumination
            child.material = new THREE.MeshPhysicalMaterial({
              color: new THREE.Color(0x030305),        // Highly polished black chrome body carapace
              metalness: 1.0,                         // Complete mirror metallic reflection
              roughness: 0.03,                        // Near zero abrasion friction highlights
              emissive: new THREE.Color(0x00f2ff),     // Deep electric cobalt inner glow
              emissiveIntensity: 0.8,                 // High radiance from inside
              clearcoat: 1.0,                         // Glossy automotive lacquer layer
              clearcoatRoughness: 0.01,               // Flawless, sharp reflection highlights
              ior: 1.62,                              // High index of refraction for dramatic screen reflections
              reflectivity: 1.0,
            });
          }
        });

        wrapper.visible = false;
        scene.add(wrapper);
        logoModelRef.current = wrapper;
        addTelemetryLog('ASSET RESOLUTION CODE 200: SAVANT LOGO GLB LOADED SUCCESSFULLY');
        setLoadingProgress(100);
      },
      (xhr) => {
        if (!isMounted) return;
        if (xhr.total > 0) {
          const progress = Math.round((xhr.loaded / xhr.total) * 100);
          setLoadingProgress(Math.min(99, progress));
        }
      },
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

// --------------------------------

        
        // Shift model scene relative to local pivot to center it
        gltf.scene.position.sub(center);
        wrapper.add(gltf.scene);
        
        wrapper.scale.set(0.01, 0.01, 0.01);
        
        // Enhance materials by making them highly reflective, glossy, and realistic, while preserving the model's actual colors and textures
        gltf.scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            
            // Apply deluxe, master-quality photorealistic black chrome with embedded internal illumination
            child.material = new THREE.MeshPhysicalMaterial({
              color: new THREE.Color(0x030305),        // Highly polished black chrome body carapace
              metalness: 1.0,                         // Complete mirror metallic reflection
              roughness: 0.03,                        // Near zero abrasion friction highlights
              emissive: new THREE.Color(0x00f2ff),     // Deep electric cobalt inner glow
              emissiveIntensity: 0.8,                 // High radiance from inside
              clearcoat: 1.0,                         // Glossy automotive lacquer layer
              clearcoatRoughness: 0.01,               // Flawless, sharp reflection highlights
              ior: 1.62,                              // High index of refraction for dramatic screen reflections
              reflectivity: 1.0,
            });
          }
        });

        wrapper.visible = false;
        scene.add(wrapper);
        logoModelRef.current = wrapper;
        addTelemetryLog('ASSET RESOLUTION CODE 200: SAVANT LOGO GLB LOADED SUCCESSFULLY');
        setLoadingProgress(100);
      },
      (xhr) => {
        if (!isMounted) return;
        if (xhr.total > 0) {
          const progress = Math.round((xhr.loaded / xhr.total) * 100);
          setLoadingProgress(Math.min(99, progress));
        }
      },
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
          

// --------------------------------

            // Apply deluxe, master-quality photorealistic black chrome with embedded internal illumination
            child.material = new THREE.MeshPhysicalMaterial({
              color: new THREE.Color(0x030305),        // Highly polished black chrome body carapace
              metalness: 1.0,                         // Complete mirror metallic reflection
              roughness: 0.03,                        // Near zero abrasion friction highlights
              emissive: new THREE.Color(0x00f2ff),     // Deep electric cobalt inner glow
              emissiveIntensity: 0.8,                 // High radiance from inside
              clearcoat: 1.0,                         // Glossy automotive lacquer layer
              clearcoatRoughness: 0.01,               // Flawless, sharp reflection highlights
              ior: 1.62,                              // High index of refraction for dramatic screen reflections
              reflectivity: 1.0,
            });
          }
        });

        wrapper.visible = false;
        scene.add(wrapper);
        logoModelRef.current = wrapper;
        addTelemetryLog('ASSET RESOLUTION CODE 200: SAVANT LOGO GLB LOADED SUCCESSFULLY');
        setLoadingProgress(100);
      },
      (xhr) => {
        if (!isMounted) return;
        if (xhr.total > 0) {
          const progress = Math.round((xhr.loaded / xhr.total) * 100);
          setLoadingProgress(Math.min(99, progress));
        }
      },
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

// --------------------------------

              color: new THREE.Color(0x030305),        // Highly polished black chrome body carapace
              metalness: 1.0,                         // Complete mirror metallic reflection
              roughness: 0.03,                        // Near zero abrasion friction highlights
              emissive: new THREE.Color(0x00f2ff),     // Deep electric cobalt inner glow
              emissiveIntensity: 0.8,                 // High radiance from inside
              clearcoat: 1.0,                         // Glossy automotive lacquer layer
              clearcoatRoughness: 0.01,               // Flawless, sharp reflection highlights
              ior: 1.62,                              // High index of refraction for dramatic screen reflections
              reflectivity: 1.0,
            });
          }
        });

        wrapper.visible = false;
        scene.add(wrapper);
        logoModelRef.current = wrapper;
        addTelemetryLog('ASSET RESOLUTION CODE 200: SAVANT LOGO GLB LOADED SUCCESSFULLY');
        setLoadingProgress(100);
      },
      (xhr) => {
        if (!isMounted) return;
        if (xhr.total > 0) {
          const progress = Math.round((xhr.loaded / xhr.total) * 100);
          setLoadingProgress(Math.min(99, progress));
        }
      },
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

// --------------------------------

              roughness: 0.03,                        // Near zero abrasion friction highlights
              emissive: new THREE.Color(0x00f2ff),     // Deep electric cobalt inner glow
              emissiveIntensity: 0.8,                 // High radiance from inside
              clearcoat: 1.0,                         // Glossy automotive lacquer layer
              clearcoatRoughness: 0.01,               // Flawless, sharp reflection highlights
              ior: 1.62,                              // High index of refraction for dramatic screen reflections
              reflectivity: 1.0,
            });
          }
        });

        wrapper.visible = false;
        scene.add(wrapper);
        logoModelRef.current = wrapper;
        addTelemetryLog('ASSET RESOLUTION CODE 200: SAVANT LOGO GLB LOADED SUCCESSFULLY');
        setLoadingProgress(100);
      },
      (xhr) => {
        if (!isMounted) return;
        if (xhr.total > 0) {
          const progress = Math.round((xhr.loaded / xhr.total) * 100);
          setLoadingProgress(Math.min(99, progress));
        }
      },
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

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
          Math.sin(now * 0.001) * 0.8,

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
          Math.sin(now * 0.001) * 0.8,
          Math.cos(now * 0.0012) * 0.4,

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
          Math.sin(now * 0.001) * 0.8,
          Math.cos(now * 0.0012) * 0.4,
          2 + Math.cos(now * 0.0008) * 0.5
        );
        camera.lookAt(coreGroup.position);

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
          Math.sin(now * 0.001) * 0.8,
          Math.cos(now * 0.0012) * 0.4,
          2 + Math.cos(now * 0.0008) * 0.5
        );
        camera.lookAt(coreGroup.position);
      }

      renderer.render(scene, camera);

// --------------------------------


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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
          Math.sin(now * 0.001) * 0.8,
          Math.cos(now * 0.0012) * 0.4,
          2 + Math.cos(now * 0.0008) * 0.5
        );
        camera.lookAt(coreGroup.position);
      }

      renderer.render(scene, camera);
    };

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
          Math.sin(now * 0.001) * 0.8,
          Math.cos(now * 0.0012) * 0.4,
          2 + Math.cos(now * 0.0008) * 0.5
        );
        camera.lookAt(coreGroup.position);
      }

      renderer.render(scene, camera);
    };
    

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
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

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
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

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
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

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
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

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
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

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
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

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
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

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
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

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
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

// --------------------------------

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

        // Hide inactive elements during operational flight (prevent loop from overriding cinematic logo visibility)
        if (currentPhase !== 'INIT') {
          coreGroup.visible = false;
          if (logoModelRef.current) logoModelRef.current.visible = false;
        }
      }

      // 4. CHRONOS CORE SYNCHRONIZER INTENSIFICATION (DESTINATION / EXIT)
      if (currentPhase === 'DESTINATION' || currentPhase === 'EXIT') {
        coreGroup.visible = true;
        coreGroup.position.set(0, 0, -12);
        
        // Spin fast
        const spinMultiplier = currentPhase === 'EXIT' ? 12 : 3;
        coreGroup.rotation.y += 0.012 * spinMultiplier;
        coreGroup.rotation.x += 0.006 * spinMultiplier;
        
        // Pulsate central core standard light
        innerCore.scale.setScalar(1 + Math.sin(now * 0.01) * 0.15);

        // Slow cinematic camera float for destination elegance
        camera.position.set(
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

// --------------------------------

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
        setPhase('FLIGHT');
      }
    });
    cinematicTimelineRef.current = tl;

    // TIMELINE CONFIGURATION:

    // 0-7s: Camera Approach slowly flying
    tl.to(camera.position, {

// --------------------------------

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
        setPhase('FLIGHT');
      }
    });
    cinematicTimelineRef.current = tl;

    // TIMELINE CONFIGURATION:

    // 0-7s: Camera Approach slowly flying
    tl.to(camera.position, {
      z: 7,

// --------------------------------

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
        setPhase('FLIGHT');
      }
    });
    cinematicTimelineRef.current = tl;

    // TIMELINE CONFIGURATION:

    // 0-7s: Camera Approach slowly flying
    tl.to(camera.position, {
      z: 7,
      y: 0.1,

// --------------------------------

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

// --------------------------------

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

// --------------------------------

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
          

// --------------------------------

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

// --------------------------------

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

// --------------------------------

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


// --------------------------------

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

// --------------------------------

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

// --------------------------------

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


// --------------------------------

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


// --------------------------------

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

// --------------------------------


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

// --------------------------------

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
            COCKPIT_CALIBRATED_NOMINAL // READY_TO_RUN
          </p>
          <button
            id="initialize-cockpit-trigger-btn"
            onClick={() => {

// --------------------------------
