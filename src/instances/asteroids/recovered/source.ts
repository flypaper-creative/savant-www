import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import gsap from 'gsap';
import { useAppState } from '../contexts/AppStateContext';
import { useAudio } from '../hooks/useAudio';

interface AsteroidMaps {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  metalnessMap: THREE.CanvasTexture;
}

const mapCache = new Map<number, AsteroidMaps>();

// Helper to generate an upgraded, hyper-photorealistic procedural asteroid canvas texture maps pack (cached and optimized to 512px)
function createAsteroidMaps(colorHex: number): AsteroidMaps {
  if (mapCache.has(colorHex)) {
    return mapCache.get(colorHex)!;
  }
  const size = 1024;
  
  // 1. Color map Canvas
  const colCanvas = document.createElement('canvas');
  colCanvas.width = size;
  colCanvas.height = size;
  const colCtx = colCanvas.getContext('2d');
  
  // 2. Bump/Height map Canvas
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bumpCtx = bumpCanvas.getContext('2d');
  
  // 3. Roughness map Canvas
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext('2d');

  // 4. Metalness map Canvas
  const metalCanvas = document.createElement('canvas');
  metalCanvas.width = size;
  metalCanvas.height = size;
  const metalCtx = metalCanvas.getContext('2d');

  if (!colCtx || !bumpCtx || !roughCtx || !metalCtx) {
    const dummyTex = new THREE.CanvasTexture(colCanvas);
    const fallbackMaps = { map: dummyTex, bumpMap: dummyTex, roughnessMap: dummyTex, metalnessMap: dummyTex };
    mapCache.set(colorHex, fallbackMaps);
    return fallbackMaps;
  }
  
  // Extract RGB channels of basic base color
  const rBase = (colorHex >> 16) & 255;
  const gBase = (colorHex >> 8) & 255;
  const bBase = colorHex & 255;
  
  colCtx.fillStyle = `rgb(${rBase}, ${gBase}, ${bBase})`;
  colCtx.fillRect(0, 0, size, size);
  
  bumpCtx.fillStyle = 'rgb(127, 127, 127)'; // Neutral mid height
  bumpCtx.fillRect(0, 0, size, size);
  
  roughCtx.fillStyle = 'rgb(240, 240, 240)'; // High standard roughness for dusty space rocks (240/255 = ~0.94)
  roughCtx.fillRect(0, 0, size, size);

  metalCtx.fillStyle = 'rgb(10, 10, 10)'; // Low metalness (10/255 = ~0.04) for standard basalt rock
  metalCtx.fillRect(0, 0, size, size);
  
  // Layer fine organic, rotated-octave mineral noise
  const colImg = colCtx.getImageData(0, 0, size, size);
  const bumpImg = bumpCtx.getImageData(0, 0, size, size);
  const roughImg = roughCtx.getImageData(0, 0, size, size);
  const metalImg = metalCtx.getImageData(0, 0, size, size);
  
  const colData = colImg.data;
  const bumpData = bumpImg.data;
  const roughData = roughImg.data;
  const metalData = metalImg.data;
  
  // Helper to calculate rotated-coordinate high-fidelity multi-octave noise
  const evalMineralNoise = (x: number, y: number) => {
    // Octave 1: base rolling formations
    const x1 = x * 0.006;
    const y1 = y * 0.006;

// --------------------------------

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import gsap from 'gsap';
import { useAppState } from '../contexts/AppStateContext';
import { useAudio } from '../hooks/useAudio';

interface AsteroidMaps {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  metalnessMap: THREE.CanvasTexture;
}

const mapCache = new Map<number, AsteroidMaps>();

// Helper to generate an upgraded, hyper-photorealistic procedural asteroid canvas texture maps pack (cached and optimized to 512px)
function createAsteroidMaps(colorHex: number): AsteroidMaps {
  if (mapCache.has(colorHex)) {
    return mapCache.get(colorHex)!;
  }
  const size = 1024;
  
  // 1. Color map Canvas
  const colCanvas = document.createElement('canvas');
  colCanvas.width = size;
  colCanvas.height = size;
  const colCtx = colCanvas.getContext('2d');
  
  // 2. Bump/Height map Canvas
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bumpCtx = bumpCanvas.getContext('2d');
  
  // 3. Roughness map Canvas
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext('2d');

  // 4. Metalness map Canvas
  const metalCanvas = document.createElement('canvas');
  metalCanvas.width = size;
  metalCanvas.height = size;
  const metalCtx = metalCanvas.getContext('2d');

  if (!colCtx || !bumpCtx || !roughCtx || !metalCtx) {
    const dummyTex = new THREE.CanvasTexture(colCanvas);
    const fallbackMaps = { map: dummyTex, bumpMap: dummyTex, roughnessMap: dummyTex, metalnessMap: dummyTex };
    mapCache.set(colorHex, fallbackMaps);
    return fallbackMaps;
  }
  
  // Extract RGB channels of basic base color
  const rBase = (colorHex >> 16) & 255;
  const gBase = (colorHex >> 8) & 255;
  const bBase = colorHex & 255;
  
  colCtx.fillStyle = `rgb(${rBase}, ${gBase}, ${bBase})`;
  colCtx.fillRect(0, 0, size, size);
  
  bumpCtx.fillStyle = 'rgb(127, 127, 127)'; // Neutral mid height
  bumpCtx.fillRect(0, 0, size, size);
  
  roughCtx.fillStyle = 'rgb(240, 240, 240)'; // High standard roughness for dusty space rocks (240/255 = ~0.94)
  roughCtx.fillRect(0, 0, size, size);

  metalCtx.fillStyle = 'rgb(10, 10, 10)'; // Low metalness (10/255 = ~0.04) for standard basalt rock
  metalCtx.fillRect(0, 0, size, size);
  
  // Layer fine organic, rotated-octave mineral noise
  const colImg = colCtx.getImageData(0, 0, size, size);
  const bumpImg = bumpCtx.getImageData(0, 0, size, size);
  const roughImg = roughCtx.getImageData(0, 0, size, size);
  const metalImg = metalCtx.getImageData(0, 0, size, size);
  
  const colData = colImg.data;
  const bumpData = bumpImg.data;
  const roughData = roughImg.data;
  const metalData = metalImg.data;
  
  // Helper to calculate rotated-coordinate high-fidelity multi-octave noise
  const evalMineralNoise = (x: number, y: number) => {
    // Octave 1: base rolling formations
    const x1 = x * 0.006;
    const y1 = y * 0.006;
    const h1 = Math.sin(x1) * Math.cos(y1);
    
    // Octave 2 (rotated by ~45 deg): medium craggy valleys
    const x2 = (x * 0.707 + y * 0.707) * 0.014;
    const y2 = (-x * 0.707 + y * 0.707) * 0.014;
    const h2 = Math.sin(x2) * Math.cos(y2) * 0.45;
    

// --------------------------------

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import gsap from 'gsap';
import { useAppState } from '../contexts/AppStateContext';
import { useAudio } from '../hooks/useAudio';

interface AsteroidMaps {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  metalnessMap: THREE.CanvasTexture;
}

const mapCache = new Map<number, AsteroidMaps>();

// Helper to generate an upgraded, hyper-photorealistic procedural asteroid canvas texture maps pack (cached and optimized to 512px)
function createAsteroidMaps(colorHex: number): AsteroidMaps {
  if (mapCache.has(colorHex)) {
    return mapCache.get(colorHex)!;
  }
  const size = 1024;
  
  // 1. Color map Canvas
  const colCanvas = document.createElement('canvas');
  colCanvas.width = size;
  colCanvas.height = size;
  const colCtx = colCanvas.getContext('2d');
  
  // 2. Bump/Height map Canvas
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bumpCtx = bumpCanvas.getContext('2d');
  
  // 3. Roughness map Canvas
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext('2d');

  // 4. Metalness map Canvas
  const metalCanvas = document.createElement('canvas');
  metalCanvas.width = size;
  metalCanvas.height = size;
  const metalCtx = metalCanvas.getContext('2d');

  if (!colCtx || !bumpCtx || !roughCtx || !metalCtx) {
    const dummyTex = new THREE.CanvasTexture(colCanvas);
    const fallbackMaps = { map: dummyTex, bumpMap: dummyTex, roughnessMap: dummyTex, metalnessMap: dummyTex };
    mapCache.set(colorHex, fallbackMaps);
    return fallbackMaps;
  }
  
  // Extract RGB channels of basic base color
  const rBase = (colorHex >> 16) & 255;
  const gBase = (colorHex >> 8) & 255;
  const bBase = colorHex & 255;
  
  colCtx.fillStyle = `rgb(${rBase}, ${gBase}, ${bBase})`;
  colCtx.fillRect(0, 0, size, size);
  
  bumpCtx.fillStyle = 'rgb(127, 127, 127)'; // Neutral mid height
  bumpCtx.fillRect(0, 0, size, size);
  
  roughCtx.fillStyle = 'rgb(240, 240, 240)'; // High standard roughness for dusty space rocks (240/255 = ~0.94)
  roughCtx.fillRect(0, 0, size, size);

  metalCtx.fillStyle = 'rgb(10, 10, 10)'; // Low metalness (10/255 = ~0.04) for standard basalt rock
  metalCtx.fillRect(0, 0, size, size);
  
  // Layer fine organic, rotated-octave mineral noise
  const colImg = colCtx.getImageData(0, 0, size, size);
  const bumpImg = bumpCtx.getImageData(0, 0, size, size);
  const roughImg = roughCtx.getImageData(0, 0, size, size);
  const metalImg = metalCtx.getImageData(0, 0, size, size);
  
  const colData = colImg.data;
  const bumpData = bumpImg.data;
  const roughData = roughImg.data;
  const metalData = metalImg.data;
  
  // Helper to calculate rotated-coordinate high-fidelity multi-octave noise
  const evalMineralNoise = (x: number, y: number) => {
    // Octave 1: base rolling formations
    const x1 = x * 0.006;
    const y1 = y * 0.006;
    const h1 = Math.sin(x1) * Math.cos(y1);
    
    // Octave 2 (rotated by ~45 deg): medium craggy valleys
    const x2 = (x * 0.707 + y * 0.707) * 0.014;
    const y2 = (-x * 0.707 + y * 0.707) * 0.014;
    const h2 = Math.sin(x2) * Math.cos(y2) * 0.45;
    
    // Octave 3 (rotated by ~120 deg): steep basalt cliffs and ridged valleys
    const x3 = (x * 0.5 - y * 0.866) * 0.0325;

// --------------------------------

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import gsap from 'gsap';
import { useAppState } from '../contexts/AppStateContext';
import { useAudio } from '../hooks/useAudio';

interface AsteroidMaps {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  metalnessMap: THREE.CanvasTexture;
}

const mapCache = new Map<number, AsteroidMaps>();

// Helper to generate an upgraded, hyper-photorealistic procedural asteroid canvas texture maps pack (cached and optimized to 512px)
function createAsteroidMaps(colorHex: number): AsteroidMaps {
  if (mapCache.has(colorHex)) {
    return mapCache.get(colorHex)!;
  }
  const size = 1024;
  
  // 1. Color map Canvas
  const colCanvas = document.createElement('canvas');
  colCanvas.width = size;
  colCanvas.height = size;
  const colCtx = colCanvas.getContext('2d');
  
  // 2. Bump/Height map Canvas
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bumpCtx = bumpCanvas.getContext('2d');
  
  // 3. Roughness map Canvas
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext('2d');

  // 4. Metalness map Canvas
  const metalCanvas = document.createElement('canvas');
  metalCanvas.width = size;
  metalCanvas.height = size;
  const metalCtx = metalCanvas.getContext('2d');

  if (!colCtx || !bumpCtx || !roughCtx || !metalCtx) {
    const dummyTex = new THREE.CanvasTexture(colCanvas);
    const fallbackMaps = { map: dummyTex, bumpMap: dummyTex, roughnessMap: dummyTex, metalnessMap: dummyTex };
    mapCache.set(colorHex, fallbackMaps);
    return fallbackMaps;
  }
  
  // Extract RGB channels of basic base color
  const rBase = (colorHex >> 16) & 255;
  const gBase = (colorHex >> 8) & 255;
  const bBase = colorHex & 255;
  
  colCtx.fillStyle = `rgb(${rBase}, ${gBase}, ${bBase})`;
  colCtx.fillRect(0, 0, size, size);
  
  bumpCtx.fillStyle = 'rgb(127, 127, 127)'; // Neutral mid height
  bumpCtx.fillRect(0, 0, size, size);
  
  roughCtx.fillStyle = 'rgb(240, 240, 240)'; // High standard roughness for dusty space rocks (240/255 = ~0.94)
  roughCtx.fillRect(0, 0, size, size);

  metalCtx.fillStyle = 'rgb(10, 10, 10)'; // Low metalness (10/255 = ~0.04) for standard basalt rock
  metalCtx.fillRect(0, 0, size, size);
  
  // Layer fine organic, rotated-octave mineral noise
  const colImg = colCtx.getImageData(0, 0, size, size);
  const bumpImg = bumpCtx.getImageData(0, 0, size, size);
  const roughImg = roughCtx.getImageData(0, 0, size, size);
  const metalImg = metalCtx.getImageData(0, 0, size, size);
  
  const colData = colImg.data;
  const bumpData = bumpImg.data;
  const roughData = roughImg.data;
  const metalData = metalImg.data;
  
  // Helper to calculate rotated-coordinate high-fidelity multi-octave noise
  const evalMineralNoise = (x: number, y: number) => {
    // Octave 1: base rolling formations
    const x1 = x * 0.006;
    const y1 = y * 0.006;
    const h1 = Math.sin(x1) * Math.cos(y1);
    
    // Octave 2 (rotated by ~45 deg): medium craggy valleys
    const x2 = (x * 0.707 + y * 0.707) * 0.014;
    const y2 = (-x * 0.707 + y * 0.707) * 0.014;
    const h2 = Math.sin(x2) * Math.cos(y2) * 0.45;
    
    // Octave 3 (rotated by ~120 deg): steep basalt cliffs and ridged valleys
    const x3 = (x * 0.5 - y * 0.866) * 0.0325;
    const y3 = (x * 0.866 + y * 0.5) * 0.0325;

// --------------------------------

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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// --------------------------------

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

    // Setup Cinematic Lighting
    const ambientLight = new THREE.AmbientLight(0x111622, 0.08); // Moody low space ambient; shadows remain deep/dark
    scene.add(ambientLight);

    // Warm stellar star key light (Representing an intense offscreen sun shining obliquely across the scene)
    const keyLight = new THREE.DirectionalLight(0xffedd5, 20.0);
    keyLight.position.set(-80, 60, -40); // Shines from high top-left, casting gorgeous oblique deep shadows
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024; // Safer, high-performance crisp shadow maps
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 10;
    keyLight.shadow.camera.far = 400;
    keyLight.shadow.bias = -0.0003; // Prevents shadow acne artifacts
    
    // Set up wide orthographic shadow camera frustum matching the asteroid flight area
    const d = 50;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    scene.add(keyLight);

    // Dynamic cyber HUD teal fill light (ambient glow inside cockpit / complementary reflection)
    const fillLight = new THREE.DirectionalLight(0x00f2ff, 1.0); // Subdued fill keeps shadows deep and realistic
    fillLight.position.set(20, 5, 10);
    scene.add(fillLight);

    // Intense high-latitude rim light (magenta/purple stardust scatter rim)
    const rimLight = new THREE.DirectionalLight(0xa855f7, 2.0);
    rimLight.position.set(-10, -25, -50);
    scene.add(rimLight);

    // Ensure the camera is added to the scene so child lights render correctly
    scene.add(camera);

    // Hyper-realistic Forward Pilot Spotlight (Offset off-axis to cast stunning oblique raking shadows and highlight craggy relief details without washing them out!)
    const spotLight = new THREE.SpotLight(0xffedd5, 12.0, 150, 0.38, 0.8, 1.5);
    spotLight.position.set(-6.5, 4.8, -2.5); // shift slightly left and above cockpit representing a mounted searchlight
    spotLight.castShadow = true;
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

// --------------------------------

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
      let geom: THREE.BufferGeometry;
      
      // Highly diverse size ranges:
      // - Tiny high-speed space dust particles (radius 0.15 - 0.4)
      // - Medium size standard basalt asteroids (radius 0.8 - 1.6)
      // - Heavy monolithic planetoid fragments (radius 2.2 - 4.5)
      let radius = 1.0;
      if (i % 3 === 0) {
        radius = 0.15 + Math.random() * 0.45; // tiny micro-asteroids
      } else if (i % 3 === 1) {
        radius = 0.8 + Math.random() * 1.0;   // medium
      } else {
        radius = 2.0 + Math.random() * 2.8;   // giant
      }

      // HIGH PERFORMANCE AND PREMIUM DETAILED GEOMETRY (Double-subdivided for defined craters and fractal ridges):
      const detail = radius < 0.6 ? 4 : radius < 1.8 ? 5 : 6;
      
      const geomType = i % 3;
      if (geomType === 0) {
        geom = new THREE.IcosahedronGeometry(radius, detail);
      } else if (geomType === 1) {
        geom = new THREE.DodecahedronGeometry(radius, detail);
      } else {
        geom = new THREE.IcosahedronGeometry(radius * 0.9, detail);
      }
      
      // Apply layered organic noise displacement first to ensure spherical details aren't stretched
      const posAttr = geom.attributes.position;
      const tempV = new THREE.Vector3();
      for (let j = 0; j < posAttr.count; j++) {
        tempV.fromBufferAttribute(posAttr, j);
        const len = tempV.length();
        const norm = tempV.clone().normalize();
        
        // Highly multi-octave basalt fracture and microscopic crystal pore mapping on the physical mesh vertices
        const nOffset = Math.sin(norm.x * 4.5) * Math.cos(norm.z * 4.5) * 0.42;
        const nBasalt = (1.0 - Math.abs(Math.sin(norm.y * 9.5) * Math.cos(norm.x * 9.5))) * 0.38; // sharp ridge cliff fold formations
        const nDetail = Math.sin(norm.z * 22.0) * Math.cos(norm.y * 22.0) * 0.12;
        const nMicro = Math.sin(norm.x * 48.0) * 0.038; // fine graining
        const nPores = Math.sin(norm.y * 110.0) * Math.cos(norm.z * 110.0) * 0.016; // high-resolution micro-fissures
        const nNano = Math.sin(norm.x * 220.0) * Math.cos(norm.y * 220.0) * 0.006; // ultra-fine crystalline structures
        
        const totalDisp = nOffset - nBasalt + nDetail + nMicro + nPores + nNano;
        tempV.addScaledVector(norm, totalDisp * len);
        posAttr.setXYZ(j, tempV.x, tempV.y, tempV.z);
      }
      geom.computeVertexNormals();
      
      // DRASTICALLY DIFFERENT SHAPES: Apply extremely asymmetrical oblong scales to geometries AFTER noise displacement
      const scaleX = 0.5 + Math.random() * 1.8;
      const scaleY = 0.5 + Math.random() * 1.8;
      const scaleZ = 0.5 + Math.random() * 1.8;
      geom.scale(scaleX, scaleY, scaleZ);
      geom.computeVertexNormals();

      // Generate custom high-res maps (diffuse, bump, roughness, metalness)
      const selColor = baseColors[i % baseColors.length];
      const maps = createAsteroidMaps(selColor);
      
      // Use premium physical material with rugged microrelief mapping for pristine photorealism
      const asteroidMat = new THREE.MeshPhysicalMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 3.5 + Math.random() * 2.5, // extreme realistic craggy relief depth
        roughnessMap: maps.roughnessMap,
        roughness: 0.95, // let the map fully drive the complex dry roughness
        metalnessMap: maps.metalnessMap,
        metalness: 0.85, // let the map fully drive metallic glints
        clearcoat: 0.25, // crystalline surface nodes
        clearcoatRoughness: 0.45,
        sheen: 0.65, // dusty stardust coating representing limb halos

// --------------------------------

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
      let geom: THREE.BufferGeometry;
      
      // Highly diverse size ranges:
      // - Tiny high-speed space dust particles (radius 0.15 - 0.4)
      // - Medium size standard basalt asteroids (radius 0.8 - 1.6)
      // - Heavy monolithic planetoid fragments (radius 2.2 - 4.5)
      let radius = 1.0;
      if (i % 3 === 0) {
        radius = 0.15 + Math.random() * 0.45; // tiny micro-asteroids
      } else if (i % 3 === 1) {
        radius = 0.8 + Math.random() * 1.0;   // medium
      } else {
        radius = 2.0 + Math.random() * 2.8;   // giant
      }

      // HIGH PERFORMANCE AND PREMIUM DETAILED GEOMETRY (Double-subdivided for defined craters and fractal ridges):
      const detail = radius < 0.6 ? 4 : radius < 1.8 ? 5 : 6;
      
      const geomType = i % 3;
      if (geomType === 0) {
        geom = new THREE.IcosahedronGeometry(radius, detail);
      } else if (geomType === 1) {
        geom = new THREE.DodecahedronGeometry(radius, detail);
      } else {
        geom = new THREE.IcosahedronGeometry(radius * 0.9, detail);
      }
      
      // Apply layered organic noise displacement first to ensure spherical details aren't stretched
      const posAttr = geom.attributes.position;
      const tempV = new THREE.Vector3();
      for (let j = 0; j < posAttr.count; j++) {
        tempV.fromBufferAttribute(posAttr, j);
        const len = tempV.length();
        const norm = tempV.clone().normalize();
        
        // Highly multi-octave basalt fracture and microscopic crystal pore mapping on the physical mesh vertices
        const nOffset = Math.sin(norm.x * 4.5) * Math.cos(norm.z * 4.5) * 0.42;
        const nBasalt = (1.0 - Math.abs(Math.sin(norm.y * 9.5) * Math.cos(norm.x * 9.5))) * 0.38; // sharp ridge cliff fold formations
        const nDetail = Math.sin(norm.z * 22.0) * Math.cos(norm.y * 22.0) * 0.12;
        const nMicro = Math.sin(norm.x * 48.0) * 0.038; // fine graining
        const nPores = Math.sin(norm.y * 110.0) * Math.cos(norm.z * 110.0) * 0.016; // high-resolution micro-fissures
        const nNano = Math.sin(norm.x * 220.0) * Math.cos(norm.y * 220.0) * 0.006; // ultra-fine crystalline structures
        
        const totalDisp = nOffset - nBasalt + nDetail + nMicro + nPores + nNano;
        tempV.addScaledVector(norm, totalDisp * len);
        posAttr.setXYZ(j, tempV.x, tempV.y, tempV.z);
      }
      geom.computeVertexNormals();
      
      // DRASTICALLY DIFFERENT SHAPES: Apply extremely asymmetrical oblong scales to geometries AFTER noise displacement
      const scaleX = 0.5 + Math.random() * 1.8;
      const scaleY = 0.5 + Math.random() * 1.8;
      const scaleZ = 0.5 + Math.random() * 1.8;
      geom.scale(scaleX, scaleY, scaleZ);
      geom.computeVertexNormals();

      // Generate custom high-res maps (diffuse, bump, roughness, metalness)
      const selColor = baseColors[i % baseColors.length];
      const maps = createAsteroidMaps(selColor);
      
      // Use premium physical material with rugged microrelief mapping for pristine photorealism
      const asteroidMat = new THREE.MeshPhysicalMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 3.5 + Math.random() * 2.5, // extreme realistic craggy relief depth
        roughnessMap: maps.roughnessMap,
        roughness: 0.95, // let the map fully drive the complex dry roughness
        metalnessMap: maps.metalnessMap,
        metalness: 0.85, // let the map fully drive metallic glints
        clearcoat: 0.25, // crystalline surface nodes
        clearcoatRoughness: 0.45,
        sheen: 0.65, // dusty stardust coating representing limb halos
        sheenColor: new THREE.Color(0xb2d6f5), 

// --------------------------------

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
      let geom: THREE.BufferGeometry;
      
      // Highly diverse size ranges:
      // - Tiny high-speed space dust particles (radius 0.15 - 0.4)
      // - Medium size standard basalt asteroids (radius 0.8 - 1.6)
      // - Heavy monolithic planetoid fragments (radius 2.2 - 4.5)
      let radius = 1.0;
      if (i % 3 === 0) {
        radius = 0.15 + Math.random() * 0.45; // tiny micro-asteroids
      } else if (i % 3 === 1) {
        radius = 0.8 + Math.random() * 1.0;   // medium
      } else {
        radius = 2.0 + Math.random() * 2.8;   // giant
      }

      // HIGH PERFORMANCE AND PREMIUM DETAILED GEOMETRY (Double-subdivided for defined craters and fractal ridges):
      const detail = radius < 0.6 ? 4 : radius < 1.8 ? 5 : 6;
      
      const geomType = i % 3;
      if (geomType === 0) {
        geom = new THREE.IcosahedronGeometry(radius, detail);
      } else if (geomType === 1) {
        geom = new THREE.DodecahedronGeometry(radius, detail);
      } else {
        geom = new THREE.IcosahedronGeometry(radius * 0.9, detail);
      }
      
      // Apply layered organic noise displacement first to ensure spherical details aren't stretched
      const posAttr = geom.attributes.position;
      const tempV = new THREE.Vector3();
      for (let j = 0; j < posAttr.count; j++) {
        tempV.fromBufferAttribute(posAttr, j);
        const len = tempV.length();
        const norm = tempV.clone().normalize();
        
        // Highly multi-octave basalt fracture and microscopic crystal pore mapping on the physical mesh vertices
        const nOffset = Math.sin(norm.x * 4.5) * Math.cos(norm.z * 4.5) * 0.42;
        const nBasalt = (1.0 - Math.abs(Math.sin(norm.y * 9.5) * Math.cos(norm.x * 9.5))) * 0.38; // sharp ridge cliff fold formations
        const nDetail = Math.sin(norm.z * 22.0) * Math.cos(norm.y * 22.0) * 0.12;
        const nMicro = Math.sin(norm.x * 48.0) * 0.038; // fine graining
        const nPores = Math.sin(norm.y * 110.0) * Math.cos(norm.z * 110.0) * 0.016; // high-resolution micro-fissures
        const nNano = Math.sin(norm.x * 220.0) * Math.cos(norm.y * 220.0) * 0.006; // ultra-fine crystalline structures
        
        const totalDisp = nOffset - nBasalt + nDetail + nMicro + nPores + nNano;
        tempV.addScaledVector(norm, totalDisp * len);
        posAttr.setXYZ(j, tempV.x, tempV.y, tempV.z);
      }
      geom.computeVertexNormals();
      
      // DRASTICALLY DIFFERENT SHAPES: Apply extremely asymmetrical oblong scales to geometries AFTER noise displacement
      const scaleX = 0.5 + Math.random() * 1.8;
      const scaleY = 0.5 + Math.random() * 1.8;
      const scaleZ = 0.5 + Math.random() * 1.8;
      geom.scale(scaleX, scaleY, scaleZ);
      geom.computeVertexNormals();

      // Generate custom high-res maps (diffuse, bump, roughness, metalness)
      const selColor = baseColors[i % baseColors.length];
      const maps = createAsteroidMaps(selColor);
      
      // Use premium physical material with rugged microrelief mapping for pristine photorealism
      const asteroidMat = new THREE.MeshPhysicalMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 3.5 + Math.random() * 2.5, // extreme realistic craggy relief depth
        roughnessMap: maps.roughnessMap,
        roughness: 0.95, // let the map fully drive the complex dry roughness
        metalnessMap: maps.metalnessMap,
        metalness: 0.85, // let the map fully drive metallic glints
        clearcoat: 0.25, // crystalline surface nodes
        clearcoatRoughness: 0.45,
        sheen: 0.65, // dusty stardust coating representing limb halos
        sheenColor: new THREE.Color(0xb2d6f5), 
        sheenRoughness: 0.75,
        flatShading: false,

// --------------------------------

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
      let geom: THREE.BufferGeometry;
      
      // Highly diverse size ranges:
      // - Tiny high-speed space dust particles (radius 0.15 - 0.4)
      // - Medium size standard basalt asteroids (radius 0.8 - 1.6)
      // - Heavy monolithic planetoid fragments (radius 2.2 - 4.5)
      let radius = 1.0;
      if (i % 3 === 0) {
        radius = 0.15 + Math.random() * 0.45; // tiny micro-asteroids
      } else if (i % 3 === 1) {
        radius = 0.8 + Math.random() * 1.0;   // medium
      } else {
        radius = 2.0 + Math.random() * 2.8;   // giant
      }

      // HIGH PERFORMANCE AND PREMIUM DETAILED GEOMETRY (Double-subdivided for defined craters and fractal ridges):
      const detail = radius < 0.6 ? 4 : radius < 1.8 ? 5 : 6;
      
      const geomType = i % 3;
      if (geomType === 0) {
        geom = new THREE.IcosahedronGeometry(radius, detail);
      } else if (geomType === 1) {
        geom = new THREE.DodecahedronGeometry(radius, detail);
      } else {
        geom = new THREE.IcosahedronGeometry(radius * 0.9, detail);
      }
      
      // Apply layered organic noise displacement first to ensure spherical details aren't stretched
      const posAttr = geom.attributes.position;
      const tempV = new THREE.Vector3();
      for (let j = 0; j < posAttr.count; j++) {
        tempV.fromBufferAttribute(posAttr, j);
        const len = tempV.length();
        const norm = tempV.clone().normalize();
        
        // Highly multi-octave basalt fracture and microscopic crystal pore mapping on the physical mesh vertices
        const nOffset = Math.sin(norm.x * 4.5) * Math.cos(norm.z * 4.5) * 0.42;
        const nBasalt = (1.0 - Math.abs(Math.sin(norm.y * 9.5) * Math.cos(norm.x * 9.5))) * 0.38; // sharp ridge cliff fold formations
        const nDetail = Math.sin(norm.z * 22.0) * Math.cos(norm.y * 22.0) * 0.12;
        const nMicro = Math.sin(norm.x * 48.0) * 0.038; // fine graining
        const nPores = Math.sin(norm.y * 110.0) * Math.cos(norm.z * 110.0) * 0.016; // high-resolution micro-fissures
        const nNano = Math.sin(norm.x * 220.0) * Math.cos(norm.y * 220.0) * 0.006; // ultra-fine crystalline structures
        
        const totalDisp = nOffset - nBasalt + nDetail + nMicro + nPores + nNano;
        tempV.addScaledVector(norm, totalDisp * len);
        posAttr.setXYZ(j, tempV.x, tempV.y, tempV.z);
      }
      geom.computeVertexNormals();
      
      // DRASTICALLY DIFFERENT SHAPES: Apply extremely asymmetrical oblong scales to geometries AFTER noise displacement
      const scaleX = 0.5 + Math.random() * 1.8;
      const scaleY = 0.5 + Math.random() * 1.8;
      const scaleZ = 0.5 + Math.random() * 1.8;
      geom.scale(scaleX, scaleY, scaleZ);
      geom.computeVertexNormals();

      // Generate custom high-res maps (diffuse, bump, roughness, metalness)
      const selColor = baseColors[i % baseColors.length];
      const maps = createAsteroidMaps(selColor);
      
      // Use premium physical material with rugged microrelief mapping for pristine photorealism
      const asteroidMat = new THREE.MeshPhysicalMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 3.5 + Math.random() * 2.5, // extreme realistic craggy relief depth
        roughnessMap: maps.roughnessMap,
        roughness: 0.95, // let the map fully drive the complex dry roughness
        metalnessMap: maps.metalnessMap,
        metalness: 0.85, // let the map fully drive metallic glints
        clearcoat: 0.25, // crystalline surface nodes
        clearcoatRoughness: 0.45,
        sheen: 0.65, // dusty stardust coating representing limb halos
        sheenColor: new THREE.Color(0xb2d6f5), 
        sheenRoughness: 0.75,
        flatShading: false,
      });
      
      const asteroid = new THREE.Mesh(geom, asteroidMat);

// --------------------------------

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
      let geom: THREE.BufferGeometry;
      
      // Highly diverse size ranges:
      // - Tiny high-speed space dust particles (radius 0.15 - 0.4)
      // - Medium size standard basalt asteroids (radius 0.8 - 1.6)
      // - Heavy monolithic planetoid fragments (radius 2.2 - 4.5)
      let radius = 1.0;
      if (i % 3 === 0) {
        radius = 0.15 + Math.random() * 0.45; // tiny micro-asteroids
      } else if (i % 3 === 1) {
        radius = 0.8 + Math.random() * 1.0;   // medium
      } else {
        radius = 2.0 + Math.random() * 2.8;   // giant
      }

      // HIGH PERFORMANCE AND PREMIUM DETAILED GEOMETRY (Double-subdivided for defined craters and fractal ridges):
      const detail = radius < 0.6 ? 4 : radius < 1.8 ? 5 : 6;
      
      const geomType = i % 3;
      if (geomType === 0) {
        geom = new THREE.IcosahedronGeometry(radius, detail);
      } else if (geomType === 1) {
        geom = new THREE.DodecahedronGeometry(radius, detail);
      } else {
        geom = new THREE.IcosahedronGeometry(radius * 0.9, detail);
      }
      
      // Apply layered organic noise displacement first to ensure spherical details aren't stretched
      const posAttr = geom.attributes.position;
      const tempV = new THREE.Vector3();
      for (let j = 0; j < posAttr.count; j++) {
        tempV.fromBufferAttribute(posAttr, j);
        const len = tempV.length();
        const norm = tempV.clone().normalize();
        
        // Highly multi-octave basalt fracture and microscopic crystal pore mapping on the physical mesh vertices
        const nOffset = Math.sin(norm.x * 4.5) * Math.cos(norm.z * 4.5) * 0.42;
        const nBasalt = (1.0 - Math.abs(Math.sin(norm.y * 9.5) * Math.cos(norm.x * 9.5))) * 0.38; // sharp ridge cliff fold formations
        const nDetail = Math.sin(norm.z * 22.0) * Math.cos(norm.y * 22.0) * 0.12;
        const nMicro = Math.sin(norm.x * 48.0) * 0.038; // fine graining
        const nPores = Math.sin(norm.y * 110.0) * Math.cos(norm.z * 110.0) * 0.016; // high-resolution micro-fissures
        const nNano = Math.sin(norm.x * 220.0) * Math.cos(norm.y * 220.0) * 0.006; // ultra-fine crystalline structures
        
        const totalDisp = nOffset - nBasalt + nDetail + nMicro + nPores + nNano;
        tempV.addScaledVector(norm, totalDisp * len);
        posAttr.setXYZ(j, tempV.x, tempV.y, tempV.z);
      }
      geom.computeVertexNormals();
      
      // DRASTICALLY DIFFERENT SHAPES: Apply extremely asymmetrical oblong scales to geometries AFTER noise displacement
      const scaleX = 0.5 + Math.random() * 1.8;
      const scaleY = 0.5 + Math.random() * 1.8;
      const scaleZ = 0.5 + Math.random() * 1.8;
      geom.scale(scaleX, scaleY, scaleZ);
      geom.computeVertexNormals();

      // Generate custom high-res maps (diffuse, bump, roughness, metalness)
      const selColor = baseColors[i % baseColors.length];
      const maps = createAsteroidMaps(selColor);
      
      // Use premium physical material with rugged microrelief mapping for pristine photorealism
      const asteroidMat = new THREE.MeshPhysicalMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 3.5 + Math.random() * 2.5, // extreme realistic craggy relief depth
        roughnessMap: maps.roughnessMap,
        roughness: 0.95, // let the map fully drive the complex dry roughness
        metalnessMap: maps.metalnessMap,
        metalness: 0.85, // let the map fully drive metallic glints
        clearcoat: 0.25, // crystalline surface nodes
        clearcoatRoughness: 0.45,
        sheen: 0.65, // dusty stardust coating representing limb halos
        sheenColor: new THREE.Color(0xb2d6f5), 
        sheenRoughness: 0.75,
        flatShading: false,
      });
      
      const asteroid = new THREE.Mesh(geom, asteroidMat);
      asteroid.castShadow = true;
      asteroid.receiveShadow = true;
      
      // Scatter coordinates to form a thick, photorealistic horizontal Asteroid Belt slicing left-to-right!
      const initX = (Math.random() - 0.5) * 220; // Spread wide across and beyond edge boundaries
      const initY = (Math.random() - 0.5) * 55;  // Clustered near the central orbital plane

// --------------------------------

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
      let geom: THREE.BufferGeometry;
      
      // Highly diverse size ranges:
      // - Tiny high-speed space dust particles (radius 0.15 - 0.4)
      // - Medium size standard basalt asteroids (radius 0.8 - 1.6)
      // - Heavy monolithic planetoid fragments (radius 2.2 - 4.5)
      let radius = 1.0;
      if (i % 3 === 0) {
        radius = 0.15 + Math.random() * 0.45; // tiny micro-asteroids
      } else if (i % 3 === 1) {
        radius = 0.8 + Math.random() * 1.0;   // medium
      } else {
        radius = 2.0 + Math.random() * 2.8;   // giant
      }

      // HIGH PERFORMANCE AND PREMIUM DETAILED GEOMETRY (Double-subdivided for defined craters and fractal ridges):
      const detail = radius < 0.6 ? 4 : radius < 1.8 ? 5 : 6;
      
      const geomType = i % 3;
      if (geomType === 0) {
        geom = new THREE.IcosahedronGeometry(radius, detail);
      } else if (geomType === 1) {
        geom = new THREE.DodecahedronGeometry(radius, detail);
      } else {
        geom = new THREE.IcosahedronGeometry(radius * 0.9, detail);
      }
      
      // Apply layered organic noise displacement first to ensure spherical details aren't stretched
      const posAttr = geom.attributes.position;
      const tempV = new THREE.Vector3();
      for (let j = 0; j < posAttr.count; j++) {
        tempV.fromBufferAttribute(posAttr, j);
        const len = tempV.length();
        const norm = tempV.clone().normalize();
        
        // Highly multi-octave basalt fracture and microscopic crystal pore mapping on the physical mesh vertices
        const nOffset = Math.sin(norm.x * 4.5) * Math.cos(norm.z * 4.5) * 0.42;
        const nBasalt = (1.0 - Math.abs(Math.sin(norm.y * 9.5) * Math.cos(norm.x * 9.5))) * 0.38; // sharp ridge cliff fold formations
        const nDetail = Math.sin(norm.z * 22.0) * Math.cos(norm.y * 22.0) * 0.12;
        const nMicro = Math.sin(norm.x * 48.0) * 0.038; // fine graining
        const nPores = Math.sin(norm.y * 110.0) * Math.cos(norm.z * 110.0) * 0.016; // high-resolution micro-fissures
        const nNano = Math.sin(norm.x * 220.0) * Math.cos(norm.y * 220.0) * 0.006; // ultra-fine crystalline structures
        
        const totalDisp = nOffset - nBasalt + nDetail + nMicro + nPores + nNano;
        tempV.addScaledVector(norm, totalDisp * len);
        posAttr.setXYZ(j, tempV.x, tempV.y, tempV.z);
      }
      geom.computeVertexNormals();
      
      // DRASTICALLY DIFFERENT SHAPES: Apply extremely asymmetrical oblong scales to geometries AFTER noise displacement
      const scaleX = 0.5 + Math.random() * 1.8;
      const scaleY = 0.5 + Math.random() * 1.8;
      const scaleZ = 0.5 + Math.random() * 1.8;
      geom.scale(scaleX, scaleY, scaleZ);
      geom.computeVertexNormals();

      // Generate custom high-res maps (diffuse, bump, roughness, metalness)
      const selColor = baseColors[i % baseColors.length];
      const maps = createAsteroidMaps(selColor);
      
      // Use premium physical material with rugged microrelief mapping for pristine photorealism
      const asteroidMat = new THREE.MeshPhysicalMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 3.5 + Math.random() * 2.5, // extreme realistic craggy relief depth
        roughnessMap: maps.roughnessMap,
        roughness: 0.95, // let the map fully drive the complex dry roughness
        metalnessMap: maps.metalnessMap,
        metalness: 0.85, // let the map fully drive metallic glints
        clearcoat: 0.25, // crystalline surface nodes
        clearcoatRoughness: 0.45,
        sheen: 0.65, // dusty stardust coating representing limb halos
        sheenColor: new THREE.Color(0xb2d6f5), 
        sheenRoughness: 0.75,
        flatShading: false,
      });
      
      const asteroid = new THREE.Mesh(geom, asteroidMat);
      asteroid.castShadow = true;
      asteroid.receiveShadow = true;
      
      // Scatter coordinates to form a thick, photorealistic horizontal Asteroid Belt slicing left-to-right!
      const initX = (Math.random() - 0.5) * 220; // Spread wide across and beyond edge boundaries
      const initY = (Math.random() - 0.5) * 55;  // Clustered near the central orbital plane
      const initZ = -220 + Math.random() * 160;  // Deep space depth range
      
      asteroid.position.set(initX, initY, initZ);
      

// --------------------------------

      const posAttr = geom.attributes.position;
      const tempV = new THREE.Vector3();
      for (let j = 0; j < posAttr.count; j++) {
        tempV.fromBufferAttribute(posAttr, j);
        const len = tempV.length();
        const norm = tempV.clone().normalize();
        
        // Highly multi-octave basalt fracture and microscopic crystal pore mapping on the physical mesh vertices
        const nOffset = Math.sin(norm.x * 4.5) * Math.cos(norm.z * 4.5) * 0.42;
        const nBasalt = (1.0 - Math.abs(Math.sin(norm.y * 9.5) * Math.cos(norm.x * 9.5))) * 0.38; // sharp ridge cliff fold formations
        const nDetail = Math.sin(norm.z * 22.0) * Math.cos(norm.y * 22.0) * 0.12;
        const nMicro = Math.sin(norm.x * 48.0) * 0.038; // fine graining
        const nPores = Math.sin(norm.y * 110.0) * Math.cos(norm.z * 110.0) * 0.016; // high-resolution micro-fissures
        const nNano = Math.sin(norm.x * 220.0) * Math.cos(norm.y * 220.0) * 0.006; // ultra-fine crystalline structures
        
        const totalDisp = nOffset - nBasalt + nDetail + nMicro + nPores + nNano;
        tempV.addScaledVector(norm, totalDisp * len);
        posAttr.setXYZ(j, tempV.x, tempV.y, tempV.z);
      }
      geom.computeVertexNormals();
      
      // DRASTICALLY DIFFERENT SHAPES: Apply extremely asymmetrical oblong scales to geometries AFTER noise displacement
      const scaleX = 0.5 + Math.random() * 1.8;
      const scaleY = 0.5 + Math.random() * 1.8;
      const scaleZ = 0.5 + Math.random() * 1.8;
      geom.scale(scaleX, scaleY, scaleZ);
      geom.computeVertexNormals();

      // Generate custom high-res maps (diffuse, bump, roughness, metalness)
      const selColor = baseColors[i % baseColors.length];
      const maps = createAsteroidMaps(selColor);
      
      // Use premium physical material with rugged microrelief mapping for pristine photorealism
      const asteroidMat = new THREE.MeshPhysicalMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 3.5 + Math.random() * 2.5, // extreme realistic craggy relief depth
        roughnessMap: maps.roughnessMap,
        roughness: 0.95, // let the map fully drive the complex dry roughness
        metalnessMap: maps.metalnessMap,
        metalness: 0.85, // let the map fully drive metallic glints
        clearcoat: 0.25, // crystalline surface nodes
        clearcoatRoughness: 0.45,
        sheen: 0.65, // dusty stardust coating representing limb halos
        sheenColor: new THREE.Color(0xb2d6f5), 
        sheenRoughness: 0.75,
        flatShading: false,
      });
      
      const asteroid = new THREE.Mesh(geom, asteroidMat);
      asteroid.castShadow = true;
      asteroid.receiveShadow = true;
      
      // Scatter coordinates to form a thick, photorealistic horizontal Asteroid Belt slicing left-to-right!
      const initX = (Math.random() - 0.5) * 220; // Spread wide across and beyond edge boundaries
      const initY = (Math.random() - 0.5) * 55;  // Clustered near the central orbital plane
      const initZ = -220 + Math.random() * 160;  // Deep space depth range
      
      asteroid.position.set(initX, initY, initZ);
      
      // Primary horizontal flow from left to right crossing the screen
      // Calculate effective absolute volumetric size weight of the asteroid to drive relative physical momentum values:
      const volumeSize = radius * ((scaleX + scaleY + scaleZ) / 3);

      // Base drift speed scaled down to be slightly slower overall
      const baseFlowSpeed = 8.5 + Math.random() * 10.0;

      // Inversely scale speed relative to volume size (weight) to model inertia accurately
      const massScaleFactor = Math.max(0.35, Math.min(2.5, 1.6 / Math.sqrt(volumeSize)));

      const driftSpeedX = baseFlowSpeed * massScaleFactor;
      const driftSpeedY = ((Math.random() - 0.5) * 3.0) * massScaleFactor; // slight organic up/down drift
      const driftSpeedZ = ((Math.random() - 0.5) * 1.8) * massScaleFactor; // slight slow depth drift
      const driftVector = new THREE.Vector3(driftSpeedX, driftSpeedY, driftSpeedZ);
      
      // Asteroids rotate at completely different random Rates and Trajectories!
      // Large cosmic bodies have high rotational inertia and tumble slower than small gravel shards
      const baseSpinSpeed = 0.04 + Math.random() * 0.35;
      const spinSpeedMultiplier = baseSpinSpeed * massScaleFactor;
      const spinAxis = new THREE.Vector3(
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory pitch
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory yaw
        (Math.random() - 0.5) * 2.0    // Random rotation trajectory roll
      ).normalize();
      
      asteroid.userData = {
        driftVector,
        spin: spinAxis.multiplyScalar(spinSpeedMultiplier),
        collisionRadius: radius * Math.max(scaleX, scaleY, scaleZ) * 0.65, // derived collision bound
        originalScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
        hasCollidedCooldown: 0.0 // prevent infinite micro-re-collisions on the same frame
      };
      
      scene.add(asteroid);
      asteroidsList.push(asteroid);
    }
    asteroidsRef.current = asteroidsList;

    // 5. Create Procedural SAVANT Crystalline Core Fallback
    const coreGroup = new THREE.Group();
    
    // Outer frame mesh (Dodecahedron) - High fidelity physically-based wireframe
    const outerGeom = new THREE.DodecahedronGeometry(2, 1);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,                  // Near-black core metal
      metalness: 1.0,                   // Flawless steel reflectivity
      roughness: 0.05,
      emissive: 0x00f2ff,               // Cold fusion neon glow
      emissiveIntensity: 0.8,
      clearcoat: 1.0,

// --------------------------------

        tempV.fromBufferAttribute(posAttr, j);
        const len = tempV.length();
        const norm = tempV.clone().normalize();
        
        // Highly multi-octave basalt fracture and microscopic crystal pore mapping on the physical mesh vertices
        const nOffset = Math.sin(norm.x * 4.5) * Math.cos(norm.z * 4.5) * 0.42;
        const nBasalt = (1.0 - Math.abs(Math.sin(norm.y * 9.5) * Math.cos(norm.x * 9.5))) * 0.38; // sharp ridge cliff fold formations
        const nDetail = Math.sin(norm.z * 22.0) * Math.cos(norm.y * 22.0) * 0.12;
        const nMicro = Math.sin(norm.x * 48.0) * 0.038; // fine graining
        const nPores = Math.sin(norm.y * 110.0) * Math.cos(norm.z * 110.0) * 0.016; // high-resolution micro-fissures
        const nNano = Math.sin(norm.x * 220.0) * Math.cos(norm.y * 220.0) * 0.006; // ultra-fine crystalline structures
        
        const totalDisp = nOffset - nBasalt + nDetail + nMicro + nPores + nNano;
        tempV.addScaledVector(norm, totalDisp * len);
        posAttr.setXYZ(j, tempV.x, tempV.y, tempV.z);
      }
      geom.computeVertexNormals();
      
      // DRASTICALLY DIFFERENT SHAPES: Apply extremely asymmetrical oblong scales to geometries AFTER noise displacement
      const scaleX = 0.5 + Math.random() * 1.8;
      const scaleY = 0.5 + Math.random() * 1.8;
      const scaleZ = 0.5 + Math.random() * 1.8;
      geom.scale(scaleX, scaleY, scaleZ);
      geom.computeVertexNormals();

      // Generate custom high-res maps (diffuse, bump, roughness, metalness)
      const selColor = baseColors[i % baseColors.length];
      const maps = createAsteroidMaps(selColor);
      
      // Use premium physical material with rugged microrelief mapping for pristine photorealism
      const asteroidMat = new THREE.MeshPhysicalMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 3.5 + Math.random() * 2.5, // extreme realistic craggy relief depth
        roughnessMap: maps.roughnessMap,
        roughness: 0.95, // let the map fully drive the complex dry roughness
        metalnessMap: maps.metalnessMap,
        metalness: 0.85, // let the map fully drive metallic glints
        clearcoat: 0.25, // crystalline surface nodes
        clearcoatRoughness: 0.45,
        sheen: 0.65, // dusty stardust coating representing limb halos
        sheenColor: new THREE.Color(0xb2d6f5), 
        sheenRoughness: 0.75,
        flatShading: false,
      });
      
      const asteroid = new THREE.Mesh(geom, asteroidMat);
      asteroid.castShadow = true;
      asteroid.receiveShadow = true;
      
      // Scatter coordinates to form a thick, photorealistic horizontal Asteroid Belt slicing left-to-right!
      const initX = (Math.random() - 0.5) * 220; // Spread wide across and beyond edge boundaries
      const initY = (Math.random() - 0.5) * 55;  // Clustered near the central orbital plane
      const initZ = -220 + Math.random() * 160;  // Deep space depth range
      
      asteroid.position.set(initX, initY, initZ);
      
      // Primary horizontal flow from left to right crossing the screen
      // Calculate effective absolute volumetric size weight of the asteroid to drive relative physical momentum values:
      const volumeSize = radius * ((scaleX + scaleY + scaleZ) / 3);

      // Base drift speed scaled down to be slightly slower overall
      const baseFlowSpeed = 8.5 + Math.random() * 10.0;

      // Inversely scale speed relative to volume size (weight) to model inertia accurately
      const massScaleFactor = Math.max(0.35, Math.min(2.5, 1.6 / Math.sqrt(volumeSize)));

      const driftSpeedX = baseFlowSpeed * massScaleFactor;
      const driftSpeedY = ((Math.random() - 0.5) * 3.0) * massScaleFactor; // slight organic up/down drift
      const driftSpeedZ = ((Math.random() - 0.5) * 1.8) * massScaleFactor; // slight slow depth drift
      const driftVector = new THREE.Vector3(driftSpeedX, driftSpeedY, driftSpeedZ);
      
      // Asteroids rotate at completely different random Rates and Trajectories!
      // Large cosmic bodies have high rotational inertia and tumble slower than small gravel shards
      const baseSpinSpeed = 0.04 + Math.random() * 0.35;
      const spinSpeedMultiplier = baseSpinSpeed * massScaleFactor;
      const spinAxis = new THREE.Vector3(
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory pitch
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory yaw
        (Math.random() - 0.5) * 2.0    // Random rotation trajectory roll
      ).normalize();
      
      asteroid.userData = {
        driftVector,
        spin: spinAxis.multiplyScalar(spinSpeedMultiplier),
        collisionRadius: radius * Math.max(scaleX, scaleY, scaleZ) * 0.65, // derived collision bound
        originalScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
        hasCollidedCooldown: 0.0 // prevent infinite micro-re-collisions on the same frame
      };
      
      scene.add(asteroid);
      asteroidsList.push(asteroid);
    }
    asteroidsRef.current = asteroidsList;

    // 5. Create Procedural SAVANT Crystalline Core Fallback
    const coreGroup = new THREE.Group();
    
    // Outer frame mesh (Dodecahedron) - High fidelity physically-based wireframe
    const outerGeom = new THREE.DodecahedronGeometry(2, 1);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,                  // Near-black core metal
      metalness: 1.0,                   // Flawless steel reflectivity
      roughness: 0.05,
      emissive: 0x00f2ff,               // Cold fusion neon glow
      emissiveIntensity: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      wireframe: true,
      transparent: true,

// --------------------------------

      geom.computeVertexNormals();
      
      // DRASTICALLY DIFFERENT SHAPES: Apply extremely asymmetrical oblong scales to geometries AFTER noise displacement
      const scaleX = 0.5 + Math.random() * 1.8;
      const scaleY = 0.5 + Math.random() * 1.8;
      const scaleZ = 0.5 + Math.random() * 1.8;
      geom.scale(scaleX, scaleY, scaleZ);
      geom.computeVertexNormals();

      // Generate custom high-res maps (diffuse, bump, roughness, metalness)
      const selColor = baseColors[i % baseColors.length];
      const maps = createAsteroidMaps(selColor);
      
      // Use premium physical material with rugged microrelief mapping for pristine photorealism
      const asteroidMat = new THREE.MeshPhysicalMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 3.5 + Math.random() * 2.5, // extreme realistic craggy relief depth
        roughnessMap: maps.roughnessMap,
        roughness: 0.95, // let the map fully drive the complex dry roughness
        metalnessMap: maps.metalnessMap,
        metalness: 0.85, // let the map fully drive metallic glints
        clearcoat: 0.25, // crystalline surface nodes
        clearcoatRoughness: 0.45,
        sheen: 0.65, // dusty stardust coating representing limb halos
        sheenColor: new THREE.Color(0xb2d6f5), 
        sheenRoughness: 0.75,
        flatShading: false,
      });
      
      const asteroid = new THREE.Mesh(geom, asteroidMat);
      asteroid.castShadow = true;
      asteroid.receiveShadow = true;
      
      // Scatter coordinates to form a thick, photorealistic horizontal Asteroid Belt slicing left-to-right!
      const initX = (Math.random() - 0.5) * 220; // Spread wide across and beyond edge boundaries
      const initY = (Math.random() - 0.5) * 55;  // Clustered near the central orbital plane
      const initZ = -220 + Math.random() * 160;  // Deep space depth range
      
      asteroid.position.set(initX, initY, initZ);
      
      // Primary horizontal flow from left to right crossing the screen
      // Calculate effective absolute volumetric size weight of the asteroid to drive relative physical momentum values:
      const volumeSize = radius * ((scaleX + scaleY + scaleZ) / 3);

      // Base drift speed scaled down to be slightly slower overall
      const baseFlowSpeed = 8.5 + Math.random() * 10.0;

      // Inversely scale speed relative to volume size (weight) to model inertia accurately
      const massScaleFactor = Math.max(0.35, Math.min(2.5, 1.6 / Math.sqrt(volumeSize)));

      const driftSpeedX = baseFlowSpeed * massScaleFactor;
      const driftSpeedY = ((Math.random() - 0.5) * 3.0) * massScaleFactor; // slight organic up/down drift
      const driftSpeedZ = ((Math.random() - 0.5) * 1.8) * massScaleFactor; // slight slow depth drift
      const driftVector = new THREE.Vector3(driftSpeedX, driftSpeedY, driftSpeedZ);
      
      // Asteroids rotate at completely different random Rates and Trajectories!
      // Large cosmic bodies have high rotational inertia and tumble slower than small gravel shards
      const baseSpinSpeed = 0.04 + Math.random() * 0.35;
      const spinSpeedMultiplier = baseSpinSpeed * massScaleFactor;
      const spinAxis = new THREE.Vector3(
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory pitch
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory yaw
        (Math.random() - 0.5) * 2.0    // Random rotation trajectory roll
      ).normalize();
      
      asteroid.userData = {
        driftVector,
        spin: spinAxis.multiplyScalar(spinSpeedMultiplier),
        collisionRadius: radius * Math.max(scaleX, scaleY, scaleZ) * 0.65, // derived collision bound
        originalScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
        hasCollidedCooldown: 0.0 // prevent infinite micro-re-collisions on the same frame
      };
      
      scene.add(asteroid);
      asteroidsList.push(asteroid);
    }
    asteroidsRef.current = asteroidsList;

    // 5. Create Procedural SAVANT Crystalline Core Fallback
    const coreGroup = new THREE.Group();
    
    // Outer frame mesh (Dodecahedron) - High fidelity physically-based wireframe
    const outerGeom = new THREE.DodecahedronGeometry(2, 1);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,                  // Near-black core metal
      metalness: 1.0,                   // Flawless steel reflectivity
      roughness: 0.05,
      emissive: 0x00f2ff,               // Cold fusion neon glow
      emissiveIntensity: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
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

// --------------------------------

      
      // DRASTICALLY DIFFERENT SHAPES: Apply extremely asymmetrical oblong scales to geometries AFTER noise displacement
      const scaleX = 0.5 + Math.random() * 1.8;
      const scaleY = 0.5 + Math.random() * 1.8;
      const scaleZ = 0.5 + Math.random() * 1.8;
      geom.scale(scaleX, scaleY, scaleZ);
      geom.computeVertexNormals();

      // Generate custom high-res maps (diffuse, bump, roughness, metalness)
      const selColor = baseColors[i % baseColors.length];
      const maps = createAsteroidMaps(selColor);
      
      // Use premium physical material with rugged microrelief mapping for pristine photorealism
      const asteroidMat = new THREE.MeshPhysicalMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 3.5 + Math.random() * 2.5, // extreme realistic craggy relief depth
        roughnessMap: maps.roughnessMap,
        roughness: 0.95, // let the map fully drive the complex dry roughness
        metalnessMap: maps.metalnessMap,
        metalness: 0.85, // let the map fully drive metallic glints
        clearcoat: 0.25, // crystalline surface nodes
        clearcoatRoughness: 0.45,
        sheen: 0.65, // dusty stardust coating representing limb halos
        sheenColor: new THREE.Color(0xb2d6f5), 
        sheenRoughness: 0.75,
        flatShading: false,
      });
      
      const asteroid = new THREE.Mesh(geom, asteroidMat);
      asteroid.castShadow = true;
      asteroid.receiveShadow = true;
      
      // Scatter coordinates to form a thick, photorealistic horizontal Asteroid Belt slicing left-to-right!
      const initX = (Math.random() - 0.5) * 220; // Spread wide across and beyond edge boundaries
      const initY = (Math.random() - 0.5) * 55;  // Clustered near the central orbital plane
      const initZ = -220 + Math.random() * 160;  // Deep space depth range
      
      asteroid.position.set(initX, initY, initZ);
      
      // Primary horizontal flow from left to right crossing the screen
      // Calculate effective absolute volumetric size weight of the asteroid to drive relative physical momentum values:
      const volumeSize = radius * ((scaleX + scaleY + scaleZ) / 3);

      // Base drift speed scaled down to be slightly slower overall
      const baseFlowSpeed = 8.5 + Math.random() * 10.0;

      // Inversely scale speed relative to volume size (weight) to model inertia accurately
      const massScaleFactor = Math.max(0.35, Math.min(2.5, 1.6 / Math.sqrt(volumeSize)));

      const driftSpeedX = baseFlowSpeed * massScaleFactor;
      const driftSpeedY = ((Math.random() - 0.5) * 3.0) * massScaleFactor; // slight organic up/down drift
      const driftSpeedZ = ((Math.random() - 0.5) * 1.8) * massScaleFactor; // slight slow depth drift
      const driftVector = new THREE.Vector3(driftSpeedX, driftSpeedY, driftSpeedZ);
      
      // Asteroids rotate at completely different random Rates and Trajectories!
      // Large cosmic bodies have high rotational inertia and tumble slower than small gravel shards
      const baseSpinSpeed = 0.04 + Math.random() * 0.35;
      const spinSpeedMultiplier = baseSpinSpeed * massScaleFactor;
      const spinAxis = new THREE.Vector3(
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory pitch
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory yaw
        (Math.random() - 0.5) * 2.0    // Random rotation trajectory roll
      ).normalize();
      
      asteroid.userData = {
        driftVector,
        spin: spinAxis.multiplyScalar(spinSpeedMultiplier),
        collisionRadius: radius * Math.max(scaleX, scaleY, scaleZ) * 0.65, // derived collision bound
        originalScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
        hasCollidedCooldown: 0.0 // prevent infinite micro-re-collisions on the same frame
      };
      
      scene.add(asteroid);
      asteroidsList.push(asteroid);
    }
    asteroidsRef.current = asteroidsList;

    // 5. Create Procedural SAVANT Crystalline Core Fallback
    const coreGroup = new THREE.Group();
    
    // Outer frame mesh (Dodecahedron) - High fidelity physically-based wireframe
    const outerGeom = new THREE.DodecahedronGeometry(2, 1);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,                  // Near-black core metal
      metalness: 1.0,                   // Flawless steel reflectivity
      roughness: 0.05,
      emissive: 0x00f2ff,               // Cold fusion neon glow
      emissiveIntensity: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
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

// --------------------------------

      // DRASTICALLY DIFFERENT SHAPES: Apply extremely asymmetrical oblong scales to geometries AFTER noise displacement
      const scaleX = 0.5 + Math.random() * 1.8;
      const scaleY = 0.5 + Math.random() * 1.8;
      const scaleZ = 0.5 + Math.random() * 1.8;
      geom.scale(scaleX, scaleY, scaleZ);
      geom.computeVertexNormals();

      // Generate custom high-res maps (diffuse, bump, roughness, metalness)
      const selColor = baseColors[i % baseColors.length];
      const maps = createAsteroidMaps(selColor);
      
      // Use premium physical material with rugged microrelief mapping for pristine photorealism
      const asteroidMat = new THREE.MeshPhysicalMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 3.5 + Math.random() * 2.5, // extreme realistic craggy relief depth
        roughnessMap: maps.roughnessMap,
        roughness: 0.95, // let the map fully drive the complex dry roughness
        metalnessMap: maps.metalnessMap,
        metalness: 0.85, // let the map fully drive metallic glints
        clearcoat: 0.25, // crystalline surface nodes
        clearcoatRoughness: 0.45,
        sheen: 0.65, // dusty stardust coating representing limb halos
        sheenColor: new THREE.Color(0xb2d6f5), 
        sheenRoughness: 0.75,
        flatShading: false,
      });
      
      const asteroid = new THREE.Mesh(geom, asteroidMat);
      asteroid.castShadow = true;
      asteroid.receiveShadow = true;
      
      // Scatter coordinates to form a thick, photorealistic horizontal Asteroid Belt slicing left-to-right!
      const initX = (Math.random() - 0.5) * 220; // Spread wide across and beyond edge boundaries
      const initY = (Math.random() - 0.5) * 55;  // Clustered near the central orbital plane
      const initZ = -220 + Math.random() * 160;  // Deep space depth range
      
      asteroid.position.set(initX, initY, initZ);
      
      // Primary horizontal flow from left to right crossing the screen
      // Calculate effective absolute volumetric size weight of the asteroid to drive relative physical momentum values:
      const volumeSize = radius * ((scaleX + scaleY + scaleZ) / 3);

      // Base drift speed scaled down to be slightly slower overall
      const baseFlowSpeed = 8.5 + Math.random() * 10.0;

      // Inversely scale speed relative to volume size (weight) to model inertia accurately
      const massScaleFactor = Math.max(0.35, Math.min(2.5, 1.6 / Math.sqrt(volumeSize)));

      const driftSpeedX = baseFlowSpeed * massScaleFactor;
      const driftSpeedY = ((Math.random() - 0.5) * 3.0) * massScaleFactor; // slight organic up/down drift
      const driftSpeedZ = ((Math.random() - 0.5) * 1.8) * massScaleFactor; // slight slow depth drift
      const driftVector = new THREE.Vector3(driftSpeedX, driftSpeedY, driftSpeedZ);
      
      // Asteroids rotate at completely different random Rates and Trajectories!
      // Large cosmic bodies have high rotational inertia and tumble slower than small gravel shards
      const baseSpinSpeed = 0.04 + Math.random() * 0.35;
      const spinSpeedMultiplier = baseSpinSpeed * massScaleFactor;
      const spinAxis = new THREE.Vector3(
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory pitch
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory yaw
        (Math.random() - 0.5) * 2.0    // Random rotation trajectory roll
      ).normalize();
      
      asteroid.userData = {
        driftVector,
        spin: spinAxis.multiplyScalar(spinSpeedMultiplier),
        collisionRadius: radius * Math.max(scaleX, scaleY, scaleZ) * 0.65, // derived collision bound
        originalScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
        hasCollidedCooldown: 0.0 // prevent infinite micro-re-collisions on the same frame
      };
      
      scene.add(asteroid);
      asteroidsList.push(asteroid);
    }
    asteroidsRef.current = asteroidsList;

    // 5. Create Procedural SAVANT Crystalline Core Fallback
    const coreGroup = new THREE.Group();
    
    // Outer frame mesh (Dodecahedron) - High fidelity physically-based wireframe
    const outerGeom = new THREE.DodecahedronGeometry(2, 1);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,                  // Near-black core metal
      metalness: 1.0,                   // Flawless steel reflectivity
      roughness: 0.05,
      emissive: 0x00f2ff,               // Cold fusion neon glow
      emissiveIntensity: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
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

// --------------------------------

      const scaleY = 0.5 + Math.random() * 1.8;
      const scaleZ = 0.5 + Math.random() * 1.8;
      geom.scale(scaleX, scaleY, scaleZ);
      geom.computeVertexNormals();

      // Generate custom high-res maps (diffuse, bump, roughness, metalness)
      const selColor = baseColors[i % baseColors.length];
      const maps = createAsteroidMaps(selColor);
      
      // Use premium physical material with rugged microrelief mapping for pristine photorealism
      const asteroidMat = new THREE.MeshPhysicalMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 3.5 + Math.random() * 2.5, // extreme realistic craggy relief depth
        roughnessMap: maps.roughnessMap,
        roughness: 0.95, // let the map fully drive the complex dry roughness
        metalnessMap: maps.metalnessMap,
        metalness: 0.85, // let the map fully drive metallic glints
        clearcoat: 0.25, // crystalline surface nodes
        clearcoatRoughness: 0.45,
        sheen: 0.65, // dusty stardust coating representing limb halos
        sheenColor: new THREE.Color(0xb2d6f5), 
        sheenRoughness: 0.75,
        flatShading: false,
      });
      
      const asteroid = new THREE.Mesh(geom, asteroidMat);
      asteroid.castShadow = true;
      asteroid.receiveShadow = true;
      
      // Scatter coordinates to form a thick, photorealistic horizontal Asteroid Belt slicing left-to-right!
      const initX = (Math.random() - 0.5) * 220; // Spread wide across and beyond edge boundaries
      const initY = (Math.random() - 0.5) * 55;  // Clustered near the central orbital plane
      const initZ = -220 + Math.random() * 160;  // Deep space depth range
      
      asteroid.position.set(initX, initY, initZ);
      
      // Primary horizontal flow from left to right crossing the screen
      // Calculate effective absolute volumetric size weight of the asteroid to drive relative physical momentum values:
      const volumeSize = radius * ((scaleX + scaleY + scaleZ) / 3);

      // Base drift speed scaled down to be slightly slower overall
      const baseFlowSpeed = 8.5 + Math.random() * 10.0;

      // Inversely scale speed relative to volume size (weight) to model inertia accurately
      const massScaleFactor = Math.max(0.35, Math.min(2.5, 1.6 / Math.sqrt(volumeSize)));

      const driftSpeedX = baseFlowSpeed * massScaleFactor;
      const driftSpeedY = ((Math.random() - 0.5) * 3.0) * massScaleFactor; // slight organic up/down drift
      const driftSpeedZ = ((Math.random() - 0.5) * 1.8) * massScaleFactor; // slight slow depth drift
      const driftVector = new THREE.Vector3(driftSpeedX, driftSpeedY, driftSpeedZ);
      
      // Asteroids rotate at completely different random Rates and Trajectories!
      // Large cosmic bodies have high rotational inertia and tumble slower than small gravel shards
      const baseSpinSpeed = 0.04 + Math.random() * 0.35;
      const spinSpeedMultiplier = baseSpinSpeed * massScaleFactor;
      const spinAxis = new THREE.Vector3(
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory pitch
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory yaw
        (Math.random() - 0.5) * 2.0    // Random rotation trajectory roll
      ).normalize();
      
      asteroid.userData = {
        driftVector,
        spin: spinAxis.multiplyScalar(spinSpeedMultiplier),
        collisionRadius: radius * Math.max(scaleX, scaleY, scaleZ) * 0.65, // derived collision bound
        originalScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
        hasCollidedCooldown: 0.0 // prevent infinite micro-re-collisions on the same frame
      };
      
      scene.add(asteroid);
      asteroidsList.push(asteroid);
    }
    asteroidsRef.current = asteroidsList;

    // 5. Create Procedural SAVANT Crystalline Core Fallback
    const coreGroup = new THREE.Group();
    
    // Outer frame mesh (Dodecahedron) - High fidelity physically-based wireframe
    const outerGeom = new THREE.DodecahedronGeometry(2, 1);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,                  // Near-black core metal
      metalness: 1.0,                   // Flawless steel reflectivity
      roughness: 0.05,
      emissive: 0x00f2ff,               // Cold fusion neon glow
      emissiveIntensity: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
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


// --------------------------------

      // Generate custom high-res maps (diffuse, bump, roughness, metalness)
      const selColor = baseColors[i % baseColors.length];
      const maps = createAsteroidMaps(selColor);
      
      // Use premium physical material with rugged microrelief mapping for pristine photorealism
      const asteroidMat = new THREE.MeshPhysicalMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 3.5 + Math.random() * 2.5, // extreme realistic craggy relief depth
        roughnessMap: maps.roughnessMap,
        roughness: 0.95, // let the map fully drive the complex dry roughness
        metalnessMap: maps.metalnessMap,
        metalness: 0.85, // let the map fully drive metallic glints
        clearcoat: 0.25, // crystalline surface nodes
        clearcoatRoughness: 0.45,
        sheen: 0.65, // dusty stardust coating representing limb halos
        sheenColor: new THREE.Color(0xb2d6f5), 
        sheenRoughness: 0.75,
        flatShading: false,
      });
      
      const asteroid = new THREE.Mesh(geom, asteroidMat);
      asteroid.castShadow = true;
      asteroid.receiveShadow = true;
      
      // Scatter coordinates to form a thick, photorealistic horizontal Asteroid Belt slicing left-to-right!
      const initX = (Math.random() - 0.5) * 220; // Spread wide across and beyond edge boundaries
      const initY = (Math.random() - 0.5) * 55;  // Clustered near the central orbital plane
      const initZ = -220 + Math.random() * 160;  // Deep space depth range
      
      asteroid.position.set(initX, initY, initZ);
      
      // Primary horizontal flow from left to right crossing the screen
      // Calculate effective absolute volumetric size weight of the asteroid to drive relative physical momentum values:
      const volumeSize = radius * ((scaleX + scaleY + scaleZ) / 3);

      // Base drift speed scaled down to be slightly slower overall
      const baseFlowSpeed = 8.5 + Math.random() * 10.0;

      // Inversely scale speed relative to volume size (weight) to model inertia accurately
      const massScaleFactor = Math.max(0.35, Math.min(2.5, 1.6 / Math.sqrt(volumeSize)));

      const driftSpeedX = baseFlowSpeed * massScaleFactor;
      const driftSpeedY = ((Math.random() - 0.5) * 3.0) * massScaleFactor; // slight organic up/down drift
      const driftSpeedZ = ((Math.random() - 0.5) * 1.8) * massScaleFactor; // slight slow depth drift
      const driftVector = new THREE.Vector3(driftSpeedX, driftSpeedY, driftSpeedZ);
      
      // Asteroids rotate at completely different random Rates and Trajectories!
      // Large cosmic bodies have high rotational inertia and tumble slower than small gravel shards
      const baseSpinSpeed = 0.04 + Math.random() * 0.35;
      const spinSpeedMultiplier = baseSpinSpeed * massScaleFactor;
      const spinAxis = new THREE.Vector3(
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory pitch
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory yaw
        (Math.random() - 0.5) * 2.0    // Random rotation trajectory roll
      ).normalize();
      
      asteroid.userData = {
        driftVector,
        spin: spinAxis.multiplyScalar(spinSpeedMultiplier),
        collisionRadius: radius * Math.max(scaleX, scaleY, scaleZ) * 0.65, // derived collision bound
        originalScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
        hasCollidedCooldown: 0.0 // prevent infinite micro-re-collisions on the same frame
      };
      
      scene.add(asteroid);
      asteroidsList.push(asteroid);
    }
    asteroidsRef.current = asteroidsList;

    // 5. Create Procedural SAVANT Crystalline Core Fallback
    const coreGroup = new THREE.Group();
    
    // Outer frame mesh (Dodecahedron) - High fidelity physically-based wireframe
    const outerGeom = new THREE.DodecahedronGeometry(2, 1);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,                  // Near-black core metal
      metalness: 1.0,                   // Flawless steel reflectivity
      roughness: 0.05,
      emissive: 0x00f2ff,               // Cold fusion neon glow
      emissiveIntensity: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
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

// --------------------------------

      
      // Use premium physical material with rugged microrelief mapping for pristine photorealism
      const asteroidMat = new THREE.MeshPhysicalMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 3.5 + Math.random() * 2.5, // extreme realistic craggy relief depth
        roughnessMap: maps.roughnessMap,
        roughness: 0.95, // let the map fully drive the complex dry roughness
        metalnessMap: maps.metalnessMap,
        metalness: 0.85, // let the map fully drive metallic glints
        clearcoat: 0.25, // crystalline surface nodes
        clearcoatRoughness: 0.45,
        sheen: 0.65, // dusty stardust coating representing limb halos
        sheenColor: new THREE.Color(0xb2d6f5), 
        sheenRoughness: 0.75,
        flatShading: false,
      });
      
      const asteroid = new THREE.Mesh(geom, asteroidMat);
      asteroid.castShadow = true;
      asteroid.receiveShadow = true;
      
      // Scatter coordinates to form a thick, photorealistic horizontal Asteroid Belt slicing left-to-right!
      const initX = (Math.random() - 0.5) * 220; // Spread wide across and beyond edge boundaries
      const initY = (Math.random() - 0.5) * 55;  // Clustered near the central orbital plane
      const initZ = -220 + Math.random() * 160;  // Deep space depth range
      
      asteroid.position.set(initX, initY, initZ);
      
      // Primary horizontal flow from left to right crossing the screen
      // Calculate effective absolute volumetric size weight of the asteroid to drive relative physical momentum values:
      const volumeSize = radius * ((scaleX + scaleY + scaleZ) / 3);

      // Base drift speed scaled down to be slightly slower overall
      const baseFlowSpeed = 8.5 + Math.random() * 10.0;

      // Inversely scale speed relative to volume size (weight) to model inertia accurately
      const massScaleFactor = Math.max(0.35, Math.min(2.5, 1.6 / Math.sqrt(volumeSize)));

      const driftSpeedX = baseFlowSpeed * massScaleFactor;
      const driftSpeedY = ((Math.random() - 0.5) * 3.0) * massScaleFactor; // slight organic up/down drift
      const driftSpeedZ = ((Math.random() - 0.5) * 1.8) * massScaleFactor; // slight slow depth drift
      const driftVector = new THREE.Vector3(driftSpeedX, driftSpeedY, driftSpeedZ);
      
      // Asteroids rotate at completely different random Rates and Trajectories!
      // Large cosmic bodies have high rotational inertia and tumble slower than small gravel shards
      const baseSpinSpeed = 0.04 + Math.random() * 0.35;
      const spinSpeedMultiplier = baseSpinSpeed * massScaleFactor;
      const spinAxis = new THREE.Vector3(
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory pitch
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory yaw
        (Math.random() - 0.5) * 2.0    // Random rotation trajectory roll
      ).normalize();
      
      asteroid.userData = {
        driftVector,
        spin: spinAxis.multiplyScalar(spinSpeedMultiplier),
        collisionRadius: radius * Math.max(scaleX, scaleY, scaleZ) * 0.65, // derived collision bound
        originalScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
        hasCollidedCooldown: 0.0 // prevent infinite micro-re-collisions on the same frame
      };
      
      scene.add(asteroid);
      asteroidsList.push(asteroid);
    }
    asteroidsRef.current = asteroidsList;

    // 5. Create Procedural SAVANT Crystalline Core Fallback
    const coreGroup = new THREE.Group();
    
    // Outer frame mesh (Dodecahedron) - High fidelity physically-based wireframe
    const outerGeom = new THREE.DodecahedronGeometry(2, 1);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,                  // Near-black core metal
      metalness: 1.0,                   // Flawless steel reflectivity
      roughness: 0.05,
      emissive: 0x00f2ff,               // Cold fusion neon glow
      emissiveIntensity: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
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

// --------------------------------

        sheenRoughness: 0.75,
        flatShading: false,
      });
      
      const asteroid = new THREE.Mesh(geom, asteroidMat);
      asteroid.castShadow = true;
      asteroid.receiveShadow = true;
      
      // Scatter coordinates to form a thick, photorealistic horizontal Asteroid Belt slicing left-to-right!
      const initX = (Math.random() - 0.5) * 220; // Spread wide across and beyond edge boundaries
      const initY = (Math.random() - 0.5) * 55;  // Clustered near the central orbital plane
      const initZ = -220 + Math.random() * 160;  // Deep space depth range
      
      asteroid.position.set(initX, initY, initZ);
      
      // Primary horizontal flow from left to right crossing the screen
      // Calculate effective absolute volumetric size weight of the asteroid to drive relative physical momentum values:
      const volumeSize = radius * ((scaleX + scaleY + scaleZ) / 3);

      // Base drift speed scaled down to be slightly slower overall
      const baseFlowSpeed = 8.5 + Math.random() * 10.0;

      // Inversely scale speed relative to volume size (weight) to model inertia accurately
      const massScaleFactor = Math.max(0.35, Math.min(2.5, 1.6 / Math.sqrt(volumeSize)));

      const driftSpeedX = baseFlowSpeed * massScaleFactor;
      const driftSpeedY = ((Math.random() - 0.5) * 3.0) * massScaleFactor; // slight organic up/down drift
      const driftSpeedZ = ((Math.random() - 0.5) * 1.8) * massScaleFactor; // slight slow depth drift
      const driftVector = new THREE.Vector3(driftSpeedX, driftSpeedY, driftSpeedZ);
      
      // Asteroids rotate at completely different random Rates and Trajectories!
      // Large cosmic bodies have high rotational inertia and tumble slower than small gravel shards
      const baseSpinSpeed = 0.04 + Math.random() * 0.35;
      const spinSpeedMultiplier = baseSpinSpeed * massScaleFactor;
      const spinAxis = new THREE.Vector3(
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory pitch
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory yaw
        (Math.random() - 0.5) * 2.0    // Random rotation trajectory roll
      ).normalize();
      
      asteroid.userData = {
        driftVector,
        spin: spinAxis.multiplyScalar(spinSpeedMultiplier),
        collisionRadius: radius * Math.max(scaleX, scaleY, scaleZ) * 0.65, // derived collision bound
        originalScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
        hasCollidedCooldown: 0.0 // prevent infinite micro-re-collisions on the same frame
      };
      
      scene.add(asteroid);
      asteroidsList.push(asteroid);
    }
    asteroidsRef.current = asteroidsList;

    // 5. Create Procedural SAVANT Crystalline Core Fallback
    const coreGroup = new THREE.Group();
    
    // Outer frame mesh (Dodecahedron) - High fidelity physically-based wireframe
    const outerGeom = new THREE.DodecahedronGeometry(2, 1);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,                  // Near-black core metal
      metalness: 1.0,                   // Flawless steel reflectivity
      roughness: 0.05,
      emissive: 0x00f2ff,               // Cold fusion neon glow
      emissiveIntensity: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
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
        

// --------------------------------

      const initY = (Math.random() - 0.5) * 55;  // Clustered near the central orbital plane
      const initZ = -220 + Math.random() * 160;  // Deep space depth range
      
      asteroid.position.set(initX, initY, initZ);
      
      // Primary horizontal flow from left to right crossing the screen
      // Calculate effective absolute volumetric size weight of the asteroid to drive relative physical momentum values:
      const volumeSize = radius * ((scaleX + scaleY + scaleZ) / 3);

      // Base drift speed scaled down to be slightly slower overall
      const baseFlowSpeed = 8.5 + Math.random() * 10.0;

      // Inversely scale speed relative to volume size (weight) to model inertia accurately
      const massScaleFactor = Math.max(0.35, Math.min(2.5, 1.6 / Math.sqrt(volumeSize)));

      const driftSpeedX = baseFlowSpeed * massScaleFactor;
      const driftSpeedY = ((Math.random() - 0.5) * 3.0) * massScaleFactor; // slight organic up/down drift
      const driftSpeedZ = ((Math.random() - 0.5) * 1.8) * massScaleFactor; // slight slow depth drift
      const driftVector = new THREE.Vector3(driftSpeedX, driftSpeedY, driftSpeedZ);
      
      // Asteroids rotate at completely different random Rates and Trajectories!
      // Large cosmic bodies have high rotational inertia and tumble slower than small gravel shards
      const baseSpinSpeed = 0.04 + Math.random() * 0.35;
      const spinSpeedMultiplier = baseSpinSpeed * massScaleFactor;
      const spinAxis = new THREE.Vector3(
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory pitch
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory yaw
        (Math.random() - 0.5) * 2.0    // Random rotation trajectory roll
      ).normalize();
      
      asteroid.userData = {
        driftVector,
        spin: spinAxis.multiplyScalar(spinSpeedMultiplier),
        collisionRadius: radius * Math.max(scaleX, scaleY, scaleZ) * 0.65, // derived collision bound
        originalScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
        hasCollidedCooldown: 0.0 // prevent infinite micro-re-collisions on the same frame
      };
      
      scene.add(asteroid);
      asteroidsList.push(asteroid);
    }
    asteroidsRef.current = asteroidsList;

    // 5. Create Procedural SAVANT Crystalline Core Fallback
    const coreGroup = new THREE.Group();
    
    // Outer frame mesh (Dodecahedron) - High fidelity physically-based wireframe
    const outerGeom = new THREE.DodecahedronGeometry(2, 1);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,                  // Near-black core metal
      metalness: 1.0,                   // Flawless steel reflectivity
      roughness: 0.05,
      emissive: 0x00f2ff,               // Cold fusion neon glow
      emissiveIntensity: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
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
        

// --------------------------------


      // Base drift speed scaled down to be slightly slower overall
      const baseFlowSpeed = 8.5 + Math.random() * 10.0;

      // Inversely scale speed relative to volume size (weight) to model inertia accurately
      const massScaleFactor = Math.max(0.35, Math.min(2.5, 1.6 / Math.sqrt(volumeSize)));

      const driftSpeedX = baseFlowSpeed * massScaleFactor;
      const driftSpeedY = ((Math.random() - 0.5) * 3.0) * massScaleFactor; // slight organic up/down drift
      const driftSpeedZ = ((Math.random() - 0.5) * 1.8) * massScaleFactor; // slight slow depth drift
      const driftVector = new THREE.Vector3(driftSpeedX, driftSpeedY, driftSpeedZ);
      
      // Asteroids rotate at completely different random Rates and Trajectories!
      // Large cosmic bodies have high rotational inertia and tumble slower than small gravel shards
      const baseSpinSpeed = 0.04 + Math.random() * 0.35;
      const spinSpeedMultiplier = baseSpinSpeed * massScaleFactor;
      const spinAxis = new THREE.Vector3(
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory pitch
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory yaw
        (Math.random() - 0.5) * 2.0    // Random rotation trajectory roll
      ).normalize();
      
      asteroid.userData = {
        driftVector,
        spin: spinAxis.multiplyScalar(spinSpeedMultiplier),
        collisionRadius: radius * Math.max(scaleX, scaleY, scaleZ) * 0.65, // derived collision bound
        originalScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
        hasCollidedCooldown: 0.0 // prevent infinite micro-re-collisions on the same frame
      };
      
      scene.add(asteroid);
      asteroidsList.push(asteroid);
    }
    asteroidsRef.current = asteroidsList;

    // 5. Create Procedural SAVANT Crystalline Core Fallback
    const coreGroup = new THREE.Group();
    
    // Outer frame mesh (Dodecahedron) - High fidelity physically-based wireframe
    const outerGeom = new THREE.DodecahedronGeometry(2, 1);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,                  // Near-black core metal
      metalness: 1.0,                   // Flawless steel reflectivity
      roughness: 0.05,
      emissive: 0x00f2ff,               // Cold fusion neon glow
      emissiveIntensity: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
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

// --------------------------------

      // Base drift speed scaled down to be slightly slower overall
      const baseFlowSpeed = 8.5 + Math.random() * 10.0;

      // Inversely scale speed relative to volume size (weight) to model inertia accurately
      const massScaleFactor = Math.max(0.35, Math.min(2.5, 1.6 / Math.sqrt(volumeSize)));

      const driftSpeedX = baseFlowSpeed * massScaleFactor;
      const driftSpeedY = ((Math.random() - 0.5) * 3.0) * massScaleFactor; // slight organic up/down drift
      const driftSpeedZ = ((Math.random() - 0.5) * 1.8) * massScaleFactor; // slight slow depth drift
      const driftVector = new THREE.Vector3(driftSpeedX, driftSpeedY, driftSpeedZ);
      
      // Asteroids rotate at completely different random Rates and Trajectories!
      // Large cosmic bodies have high rotational inertia and tumble slower than small gravel shards
      const baseSpinSpeed = 0.04 + Math.random() * 0.35;
      const spinSpeedMultiplier = baseSpinSpeed * massScaleFactor;
      const spinAxis = new THREE.Vector3(
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory pitch
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory yaw
        (Math.random() - 0.5) * 2.0    // Random rotation trajectory roll
      ).normalize();
      
      asteroid.userData = {
        driftVector,
        spin: spinAxis.multiplyScalar(spinSpeedMultiplier),
        collisionRadius: radius * Math.max(scaleX, scaleY, scaleZ) * 0.65, // derived collision bound
        originalScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
        hasCollidedCooldown: 0.0 // prevent infinite micro-re-collisions on the same frame
      };
      
      scene.add(asteroid);
      asteroidsList.push(asteroid);
    }
    asteroidsRef.current = asteroidsList;

    // 5. Create Procedural SAVANT Crystalline Core Fallback
    const coreGroup = new THREE.Group();
    
    // Outer frame mesh (Dodecahedron) - High fidelity physically-based wireframe
    const outerGeom = new THREE.DodecahedronGeometry(2, 1);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,                  // Near-black core metal
      metalness: 1.0,                   // Flawless steel reflectivity
      roughness: 0.05,
      emissive: 0x00f2ff,               // Cold fusion neon glow
      emissiveIntensity: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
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

// --------------------------------


      // Inversely scale speed relative to volume size (weight) to model inertia accurately
      const massScaleFactor = Math.max(0.35, Math.min(2.5, 1.6 / Math.sqrt(volumeSize)));

      const driftSpeedX = baseFlowSpeed * massScaleFactor;
      const driftSpeedY = ((Math.random() - 0.5) * 3.0) * massScaleFactor; // slight organic up/down drift
      const driftSpeedZ = ((Math.random() - 0.5) * 1.8) * massScaleFactor; // slight slow depth drift
      const driftVector = new THREE.Vector3(driftSpeedX, driftSpeedY, driftSpeedZ);
      
      // Asteroids rotate at completely different random Rates and Trajectories!
      // Large cosmic bodies have high rotational inertia and tumble slower than small gravel shards
      const baseSpinSpeed = 0.04 + Math.random() * 0.35;
      const spinSpeedMultiplier = baseSpinSpeed * massScaleFactor;
      const spinAxis = new THREE.Vector3(
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory pitch
        (Math.random() - 0.5) * 2.0,   // Random rotation trajectory yaw
        (Math.random() - 0.5) * 2.0    // Random rotation trajectory roll
      ).normalize();
      
      asteroid.userData = {
        driftVector,
        spin: spinAxis.multiplyScalar(spinSpeedMultiplier),
        collisionRadius: radius * Math.max(scaleX, scaleY, scaleZ) * 0.65, // derived collision bound
        originalScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
        hasCollidedCooldown: 0.0 // prevent infinite micro-re-collisions on the same frame
      };
      
      scene.add(asteroid);
      asteroidsList.push(asteroid);
    }
    asteroidsRef.current = asteroidsList;

    // 5. Create Procedural SAVANT Crystalline Core Fallback
    const coreGroup = new THREE.Group();
    
    // Outer frame mesh (Dodecahedron) - High fidelity physically-based wireframe
    const outerGeom = new THREE.DodecahedronGeometry(2, 1);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,                  // Near-black core metal
      metalness: 1.0,                   // Flawless steel reflectivity
      roughness: 0.05,
      emissive: 0x00f2ff,               // Cold fusion neon glow
      emissiveIntensity: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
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

// --------------------------------

            // 4. Wrap around boundary reset if trail flies past camera plane
            if (warpPos.array[idx + 2] > 14) {
              warpPos.array[idx + 2] = -160;
              
              // Regenerate random radial coordinates to prevent repeating alignments
              const radius = 12 + Math.random() * 55;
              const angle = Math.random() * Math.PI * 2;
              const reX = Math.cos(angle) * radius;
              const reY = Math.sin(angle) * radius;

              warpPos.array[idx] = reX;
              warpPos.array[idx + 1] = reY;
              
              warpPos.array[idx + 3] = reX;
              warpPos.array[idx + 4] = reY;
              warpPos.array[idx + 5] = -160 - streakFactor;
            }
          }
          warpPos.needsUpdate = true;
        }

        // Spaceflight visual shake logic - DISABLED ("Don't shake screen")
        if (screenShake > 0) {
          // Screen shake completely disabled per user request
        }

        // PORTALS ARE HIDDEN (Prism cyber highways and runways bypassed)
        gateGroup.visible = false;
        warpTunnelGroup.visible = false;

        // Animate slow unique organic asteroids with active 3D boundaries checking & deflect collisions
        asteroidsList.forEach((rock, idx) => {
          const uData = rock.userData;
          
          if (uData.hasCollidedCooldown > 0) {
            uData.hasCollidedCooldown -= delta;
          }
          
          // Z ranges from -220 to -60. Normalizing it for parallax depth factor:
          const zPos = rock.position.z;
          const depthFactor = 0.15 + 1.85 * ((zPos - (-220)) / ((-60) - (-220)));

          // Determine a realistic deep-space horizontal flow forward speed component
          let shipSpeedZ = 1.0; 
          if (currentPhase === 'BOOT') {
            shipSpeedZ = 1.8;
          } else if (currentPhase === 'INIT') {
            shipSpeedZ = 0.5;
          } else if (currentPhase === 'FLIGHT') {
            shipSpeedZ = 1.5 + (telemetryRef.current.velocity / 1200) * 3.5;
          }
          
          // Apply horizontal/vertical organic drift + forward relative travel velocity
          rock.position.x += uData.driftVector.x * depthFactor * delta;
          rock.position.y += uData.driftVector.y * depthFactor * delta;
          rock.position.z += (uData.driftVector.z + shipSpeedZ) * delta;

          // Apply pilot's cockpit steering compensation shift (Realistic depth-accurate Parallax!)
          // Closer objects react much more strongly to camera tilt and move sideways faster,
          // simulating extreme physical inertia lag.
          rock.position.x -= shipVelocityRef.current.x * delta * 42 * depthFactor;
          rock.position.y -= shipVelocityRef.current.y * delta * 42 * depthFactor;
          
          // Recycle coordinate ranges as the asteroid belt flows from left side straight through to the right side
          const boundaryX = 110 + depthFactor * 40;
          if (rock.position.x > boundaryX) {
            rock.position.x = -boundaryX;
            rock.position.y = (Math.random() - 0.5) * 55; // Re-scatter vertically for organic variety
            rock.position.z = -220 + Math.random() * 160; // Re-scatter depth variety
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          if (rock.position.x < -boundaryX) {
            rock.position.x = boundaryX;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          
          const boundaryY = 48 + depthFactor * 10;
          if (rock.position.y > boundaryY) {
            rock.position.y = -boundaryY;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          if (rock.position.y < -boundaryY) {
            rock.position.y = boundaryY;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }

          // When an asteroid passes behind the camera plane, we spawn it anew on the far left side
          // with randomized height and depth, giving the visual effect of an infinite stream.
          if (rock.position.z > 6) {
            rock.position.z = -220;

// --------------------------------

            if (warpPos.array[idx + 2] > 14) {
              warpPos.array[idx + 2] = -160;
              
              // Regenerate random radial coordinates to prevent repeating alignments
              const radius = 12 + Math.random() * 55;
              const angle = Math.random() * Math.PI * 2;
              const reX = Math.cos(angle) * radius;
              const reY = Math.sin(angle) * radius;

              warpPos.array[idx] = reX;
              warpPos.array[idx + 1] = reY;
              
              warpPos.array[idx + 3] = reX;
              warpPos.array[idx + 4] = reY;
              warpPos.array[idx + 5] = -160 - streakFactor;
            }
          }
          warpPos.needsUpdate = true;
        }

        // Spaceflight visual shake logic - DISABLED ("Don't shake screen")
        if (screenShake > 0) {
          // Screen shake completely disabled per user request
        }

        // PORTALS ARE HIDDEN (Prism cyber highways and runways bypassed)
        gateGroup.visible = false;
        warpTunnelGroup.visible = false;

        // Animate slow unique organic asteroids with active 3D boundaries checking & deflect collisions
        asteroidsList.forEach((rock, idx) => {
          const uData = rock.userData;
          
          if (uData.hasCollidedCooldown > 0) {
            uData.hasCollidedCooldown -= delta;
          }
          
          // Z ranges from -220 to -60. Normalizing it for parallax depth factor:
          const zPos = rock.position.z;
          const depthFactor = 0.15 + 1.85 * ((zPos - (-220)) / ((-60) - (-220)));

          // Determine a realistic deep-space horizontal flow forward speed component
          let shipSpeedZ = 1.0; 
          if (currentPhase === 'BOOT') {
            shipSpeedZ = 1.8;
          } else if (currentPhase === 'INIT') {
            shipSpeedZ = 0.5;
          } else if (currentPhase === 'FLIGHT') {
            shipSpeedZ = 1.5 + (telemetryRef.current.velocity / 1200) * 3.5;
          }
          
          // Apply horizontal/vertical organic drift + forward relative travel velocity
          rock.position.x += uData.driftVector.x * depthFactor * delta;
          rock.position.y += uData.driftVector.y * depthFactor * delta;
          rock.position.z += (uData.driftVector.z + shipSpeedZ) * delta;

          // Apply pilot's cockpit steering compensation shift (Realistic depth-accurate Parallax!)
          // Closer objects react much more strongly to camera tilt and move sideways faster,
          // simulating extreme physical inertia lag.
          rock.position.x -= shipVelocityRef.current.x * delta * 42 * depthFactor;
          rock.position.y -= shipVelocityRef.current.y * delta * 42 * depthFactor;
          
          // Recycle coordinate ranges as the asteroid belt flows from left side straight through to the right side
          const boundaryX = 110 + depthFactor * 40;
          if (rock.position.x > boundaryX) {
            rock.position.x = -boundaryX;
            rock.position.y = (Math.random() - 0.5) * 55; // Re-scatter vertically for organic variety
            rock.position.z = -220 + Math.random() * 160; // Re-scatter depth variety
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          if (rock.position.x < -boundaryX) {
            rock.position.x = boundaryX;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          
          const boundaryY = 48 + depthFactor * 10;
          if (rock.position.y > boundaryY) {
            rock.position.y = -boundaryY;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          if (rock.position.y < -boundaryY) {
            rock.position.y = boundaryY;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }

          // When an asteroid passes behind the camera plane, we spawn it anew on the far left side
          // with randomized height and depth, giving the visual effect of an infinite stream.
          if (rock.position.z > 6) {
            rock.position.z = -220;
            const boundaryXAtDeep = 110 + 0.15 * 40;

// --------------------------------

          
          if (uData.hasCollidedCooldown > 0) {
            uData.hasCollidedCooldown -= delta;
          }
          
          // Z ranges from -220 to -60. Normalizing it for parallax depth factor:
          const zPos = rock.position.z;
          const depthFactor = 0.15 + 1.85 * ((zPos - (-220)) / ((-60) - (-220)));

          // Determine a realistic deep-space horizontal flow forward speed component
          let shipSpeedZ = 1.0; 
          if (currentPhase === 'BOOT') {
            shipSpeedZ = 1.8;
          } else if (currentPhase === 'INIT') {
            shipSpeedZ = 0.5;
          } else if (currentPhase === 'FLIGHT') {
            shipSpeedZ = 1.5 + (telemetryRef.current.velocity / 1200) * 3.5;
          }
          
          // Apply horizontal/vertical organic drift + forward relative travel velocity
          rock.position.x += uData.driftVector.x * depthFactor * delta;
          rock.position.y += uData.driftVector.y * depthFactor * delta;
          rock.position.z += (uData.driftVector.z + shipSpeedZ) * delta;

          // Apply pilot's cockpit steering compensation shift (Realistic depth-accurate Parallax!)
          // Closer objects react much more strongly to camera tilt and move sideways faster,
          // simulating extreme physical inertia lag.
          rock.position.x -= shipVelocityRef.current.x * delta * 42 * depthFactor;
          rock.position.y -= shipVelocityRef.current.y * delta * 42 * depthFactor;
          
          // Recycle coordinate ranges as the asteroid belt flows from left side straight through to the right side
          const boundaryX = 110 + depthFactor * 40;
          if (rock.position.x > boundaryX) {
            rock.position.x = -boundaryX;
            rock.position.y = (Math.random() - 0.5) * 55; // Re-scatter vertically for organic variety
            rock.position.z = -220 + Math.random() * 160; // Re-scatter depth variety
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          if (rock.position.x < -boundaryX) {
            rock.position.x = boundaryX;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          
          const boundaryY = 48 + depthFactor * 10;
          if (rock.position.y > boundaryY) {
            rock.position.y = -boundaryY;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          if (rock.position.y < -boundaryY) {
            rock.position.y = boundaryY;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }

          // When an asteroid passes behind the camera plane, we spawn it anew on the far left side
          // with randomized height and depth, giving the visual effect of an infinite stream.
          if (rock.position.z > 6) {
            rock.position.z = -220;
            const boundaryXAtDeep = 110 + 0.15 * 40;
            rock.position.x = -boundaryXAtDeep; // Enter from left side!
            rock.position.y = (Math.random() - 0.5) * 55;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          if (rock.position.z < -220) {
            // Safety bound boundary wrap
            rock.position.z = 6;
          }
          
          // Apply organic rotation tumbling speeds
          rock.rotation.x += uData.spin.x * delta;
          rock.rotation.y += uData.spin.y * delta;
          rock.rotation.z += uData.spin.z * delta;
        });

        // ASTEROID-ASTEROID COLLISION CHECKING & DEFLECTIONS
        for (let i = 0; i < asteroidsList.length; i++) {
          const rA = asteroidsList[i];
          if (!rA.visible) continue;
          const uA = rA.userData;
          for (let j = i + 1; j < asteroidsList.length; j++) {
            const rB = asteroidsList[j];
            if (!rB.visible) continue;
            const uB = rB.userData;
            
            const dist = rA.position.distanceTo(rB.position);
            const minDist = uA.collisionRadius + uB.collisionRadius;

// --------------------------------

          if (rock.position.x < -boundaryX) {
            rock.position.x = boundaryX;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          
          const boundaryY = 48 + depthFactor * 10;
          if (rock.position.y > boundaryY) {
            rock.position.y = -boundaryY;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          if (rock.position.y < -boundaryY) {
            rock.position.y = boundaryY;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }

          // When an asteroid passes behind the camera plane, we spawn it anew on the far left side
          // with randomized height and depth, giving the visual effect of an infinite stream.
          if (rock.position.z > 6) {
            rock.position.z = -220;
            const boundaryXAtDeep = 110 + 0.15 * 40;
            rock.position.x = -boundaryXAtDeep; // Enter from left side!
            rock.position.y = (Math.random() - 0.5) * 55;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          if (rock.position.z < -220) {
            // Safety bound boundary wrap
            rock.position.z = 6;
          }
          
          // Apply organic rotation tumbling speeds
          rock.rotation.x += uData.spin.x * delta;
          rock.rotation.y += uData.spin.y * delta;
          rock.rotation.z += uData.spin.z * delta;
        });

        // ASTEROID-ASTEROID COLLISION CHECKING & DEFLECTIONS
        for (let i = 0; i < asteroidsList.length; i++) {
          const rA = asteroidsList[i];
          if (!rA.visible) continue;
          const uA = rA.userData;
          for (let j = i + 1; j < asteroidsList.length; j++) {
            const rB = asteroidsList[j];
            if (!rB.visible) continue;
            const uB = rB.userData;
            
            const dist = rA.position.distanceTo(rB.position);
            const minDist = uA.collisionRadius + uB.collisionRadius;
            
            if (dist < minDist) {
              // Resolve 3D overlapping contact
              const normal = new THREE.Vector3().subVectors(rA.position, rB.position).normalize();
              const overlap = minDist - dist;
              rA.position.addScaledVector(normal, overlap * 0.5);
              rB.position.addScaledVector(normal, -overlap * 0.5);
              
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

// --------------------------------

              rock.visible = true;
            }
          }

          // When an asteroid passes behind the camera plane, we spawn it anew on the far left side
          // with randomized height and depth, giving the visual effect of an infinite stream.
          if (rock.position.z > 6) {
            rock.position.z = -220;
            const boundaryXAtDeep = 110 + 0.15 * 40;
            rock.position.x = -boundaryXAtDeep; // Enter from left side!
            rock.position.y = (Math.random() - 0.5) * 55;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          if (rock.position.z < -220) {
            // Safety bound boundary wrap
            rock.position.z = 6;
          }
          
          // Apply organic rotation tumbling speeds
          rock.rotation.x += uData.spin.x * delta;
          rock.rotation.y += uData.spin.y * delta;
          rock.rotation.z += uData.spin.z * delta;
        });

        // ASTEROID-ASTEROID COLLISION CHECKING & DEFLECTIONS
        for (let i = 0; i < asteroidsList.length; i++) {
          const rA = asteroidsList[i];
          if (!rA.visible) continue;
          const uA = rA.userData;
          for (let j = i + 1; j < asteroidsList.length; j++) {
            const rB = asteroidsList[j];
            if (!rB.visible) continue;
            const uB = rB.userData;
            
            const dist = rA.position.distanceTo(rB.position);
            const minDist = uA.collisionRadius + uB.collisionRadius;
            
            if (dist < minDist) {
              // Resolve 3D overlapping contact
              const normal = new THREE.Vector3().subVectors(rA.position, rB.position).normalize();
              const overlap = minDist - dist;
              rA.position.addScaledVector(normal, overlap * 0.5);
              rB.position.addScaledVector(normal, -overlap * 0.5);
              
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

// --------------------------------

            }
          }

          // When an asteroid passes behind the camera plane, we spawn it anew on the far left side
          // with randomized height and depth, giving the visual effect of an infinite stream.
          if (rock.position.z > 6) {
            rock.position.z = -220;
            const boundaryXAtDeep = 110 + 0.15 * 40;
            rock.position.x = -boundaryXAtDeep; // Enter from left side!
            rock.position.y = (Math.random() - 0.5) * 55;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          if (rock.position.z < -220) {
            // Safety bound boundary wrap
            rock.position.z = 6;
          }
          
          // Apply organic rotation tumbling speeds
          rock.rotation.x += uData.spin.x * delta;
          rock.rotation.y += uData.spin.y * delta;
          rock.rotation.z += uData.spin.z * delta;
        });

        // ASTEROID-ASTEROID COLLISION CHECKING & DEFLECTIONS
        for (let i = 0; i < asteroidsList.length; i++) {
          const rA = asteroidsList[i];
          if (!rA.visible) continue;
          const uA = rA.userData;
          for (let j = i + 1; j < asteroidsList.length; j++) {
            const rB = asteroidsList[j];
            if (!rB.visible) continue;
            const uB = rB.userData;
            
            const dist = rA.position.distanceTo(rB.position);
            const minDist = uA.collisionRadius + uB.collisionRadius;
            
            if (dist < minDist) {
              // Resolve 3D overlapping contact
              const normal = new THREE.Vector3().subVectors(rA.position, rB.position).normalize();
              const overlap = minDist - dist;
              rA.position.addScaledVector(normal, overlap * 0.5);
              rB.position.addScaledVector(normal, -overlap * 0.5);
              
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

// --------------------------------

          // When an asteroid passes behind the camera plane, we spawn it anew on the far left side
          // with randomized height and depth, giving the visual effect of an infinite stream.
          if (rock.position.z > 6) {
            rock.position.z = -220;
            const boundaryXAtDeep = 110 + 0.15 * 40;
            rock.position.x = -boundaryXAtDeep; // Enter from left side!
            rock.position.y = (Math.random() - 0.5) * 55;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          if (rock.position.z < -220) {
            // Safety bound boundary wrap
            rock.position.z = 6;
          }
          
          // Apply organic rotation tumbling speeds
          rock.rotation.x += uData.spin.x * delta;
          rock.rotation.y += uData.spin.y * delta;
          rock.rotation.z += uData.spin.z * delta;
        });

        // ASTEROID-ASTEROID COLLISION CHECKING & DEFLECTIONS
        for (let i = 0; i < asteroidsList.length; i++) {
          const rA = asteroidsList[i];
          if (!rA.visible) continue;
          const uA = rA.userData;
          for (let j = i + 1; j < asteroidsList.length; j++) {
            const rB = asteroidsList[j];
            if (!rB.visible) continue;
            const uB = rB.userData;
            
            const dist = rA.position.distanceTo(rB.position);
            const minDist = uA.collisionRadius + uB.collisionRadius;
            
            if (dist < minDist) {
              // Resolve 3D overlapping contact
              const normal = new THREE.Vector3().subVectors(rA.position, rB.position).normalize();
              const overlap = minDist - dist;
              rA.position.addScaledVector(normal, overlap * 0.5);
              rB.position.addScaledVector(normal, -overlap * 0.5);
              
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

// --------------------------------

          // with randomized height and depth, giving the visual effect of an infinite stream.
          if (rock.position.z > 6) {
            rock.position.z = -220;
            const boundaryXAtDeep = 110 + 0.15 * 40;
            rock.position.x = -boundaryXAtDeep; // Enter from left side!
            rock.position.y = (Math.random() - 0.5) * 55;
            if (!rock.visible) {
              const orig = uData.originalScale || new THREE.Vector3(1, 1, 1);
              rock.scale.copy(orig);
              uData.collisionRadius = orig.x * 0.65;
              rock.visible = true;
            }
          }
          if (rock.position.z < -220) {
            // Safety bound boundary wrap
            rock.position.z = 6;
          }
          
          // Apply organic rotation tumbling speeds
          rock.rotation.x += uData.spin.x * delta;
          rock.rotation.y += uData.spin.y * delta;
          rock.rotation.z += uData.spin.z * delta;
        });

        // ASTEROID-ASTEROID COLLISION CHECKING & DEFLECTIONS
        for (let i = 0; i < asteroidsList.length; i++) {
          const rA = asteroidsList[i];
          if (!rA.visible) continue;
          const uA = rA.userData;
          for (let j = i + 1; j < asteroidsList.length; j++) {
            const rB = asteroidsList[j];
            if (!rB.visible) continue;
            const uB = rB.userData;
            
            const dist = rA.position.distanceTo(rB.position);
            const minDist = uA.collisionRadius + uB.collisionRadius;
            
            if (dist < minDist) {
              // Resolve 3D overlapping contact
              const normal = new THREE.Vector3().subVectors(rA.position, rB.position).normalize();
              const overlap = minDist - dist;
              rA.position.addScaledVector(normal, overlap * 0.5);
              rB.position.addScaledVector(normal, -overlap * 0.5);
              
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

// --------------------------------

            
            if (dist < minDist) {
              // Resolve 3D overlapping contact
              const normal = new THREE.Vector3().subVectors(rA.position, rB.position).normalize();
              const overlap = minDist - dist;
              rA.position.addScaledVector(normal, overlap * 0.5);
              rB.position.addScaledVector(normal, -overlap * 0.5);
              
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

// --------------------------------

      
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

    const nebPlane1 = scene?.getObjectByName('nebula_plane_1') as THREE.Mesh | undefined;
    const nebPlane2 = scene?.getObjectByName('nebula_plane_2') as THREE.Mesh | undefined;

// --------------------------------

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

    const nebPlane1 = scene?.getObjectByName('nebula_plane_1') as THREE.Mesh | undefined;
    const nebPlane2 = scene?.getObjectByName('nebula_plane_2') as THREE.Mesh | undefined;
    const nebPlane3 = scene?.getObjectByName('nebula_plane_3') as THREE.Mesh | undefined;

// --------------------------------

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

// --------------------------------

          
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

// --------------------------------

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

// --------------------------------

          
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

// --------------------------------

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

// --------------------------------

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

// --------------------------------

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
      duration: 5.2,
      ease: 'power2.inOut',
    }, 7.1);

    // Dynamic physical spin-down decay: spins fast-counterclockwise initially, then settles into slow rotation
    logoSpinSpeedRef.current = -15.0; 
    tl.to(logoSpinSpeedRef, {
      current: -0.15, // settles down to a slow, majestic, continuous counterclockwise drift

// --------------------------------
