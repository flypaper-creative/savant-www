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
    const h3 = (1.0 - Math.abs(Math.sin(x3) * Math.cos(y3))) * 0.35;
    
    // Octave 4 (rotated by ~75 deg): high-frequency rocky crevices
    const x4 = (x * 0.259 + y * 0.966) * 0.08;
    const y4 = (-x * 0.966 + y * 0.259) * 0.08;
    const h4 = Math.sin(x4) * Math.cos(y4) * 0.12;
    
    // Octave 5: fine micro-gravel and surface pore noise
    const x5 = (x * 0.966 - y * 0.259) * 0.19;
    const y5 = (x * 0.259 + y * 0.966) * 0.19;
    const h5 = Math.sin(x5) * Math.cos(y5) * 0.045;
    
    // Add grainy organic stardust granules
    const grain = (Math.sin(x * 15.3 + y * 4.9) * 43758.5453 % 1) * 0.018;
    
    const heightVal = h1 + h2 - h3 + h4 + h5 + grain; // height in range ~ [-1.3, 1.3]
    
    // Ambient Occlusion: Darken the deep crevices and valleys (where height is low)
    const occlusion = Math.max(0.12, Math.min(1.0, (heightVal + 0.8) * 0.75));
    
    // Roughness: high ridges are polished basalt/crystals (~0.35), deep dusty valleys are extremely rough (~0.98)
    const roughness = Math.max(0.35, Math.min(1.0, 0.94 - (heightVal * 0.20)));
    
    // Metalness: high-reaching iron-nickel mineral nodes
    const metalness = heightVal > 0.45 ? Math.min(0.85, (heightVal - 0.45) * 1.2) : 0.03;
    
    return { height: heightVal, roughness, metalness, occlusion };
  };

  for (let i = 0; i < colData.length; i += 4) {
    const idx = i / 4;
    const x = idx % size;
    const y = Math.floor(idx / size);
    
    const { height, roughness, metalness, occlusion } = evalMineralNoise(x, y);
    
    // Natural mineral pigment variegated shading
    let r = rBase;
    let g = gBase;
    let b = bBase;
    
    // Layer 1: Enhanced Limonitic iron oxide rust on highly exposed slopes (slight height bias)
    if (height > 0.05) {
      r += (height - 0.05) * 85;
      g += (height - 0.05) * 38;
      b -= (height - 0.05) * 52;
    }
    // Layer 2: Deep carbonaceous basalt silicates in deep crevices (valleys)
    if (height < -0.05) {
      r += height * 22;
      g += height * 12;
      b -= height * 50; // boosts coolness
    }
    // Layer 3: Trace green/teal copper oxidation (isolated mineral pockets)
    const copperPocket = Math.sin(x * 0.02) * Math.cos(y * 0.02);
    if (copperPocket > 0.8 && height > -0.2) {
      r -= 25;
      g += 35;
      b += 20;
    }
    
    // Layer 4: Glistening crystalline quartz/nickel-iron grains (white/silver highlights)
    const crystalGrain = Math.sin(x * 7.5) * Math.cos(y * 7.5);
    if (crystalGrain > 0.88) {
      r += 75;
      g += 75;
      b += 85;
    }

    // Layer 5: High-frequency micro-noise graining for true photorealism
    const microGrain = (Math.sin(x * 63.2 + y * 97.4) * 12345.67 % 1) * 12;
    r += microGrain;
    g += microGrain;
    b += microGrain;
    
    // Apply Ambient Occlusion!
    colData[i] = Math.max(0, Math.min(255, r * occlusion));
    colData[i + 1] = Math.max(0, Math.min(255, g * occlusion));
    colData[i + 2] = Math.max(0, Math.min(255, b * occlusion));
    
    // Bump Map: maps heightVal into 0-255 height values
    bumpData[i] = Math.max(0, Math.min(255, 127 + height * 105));
    bumpData[i + 1] = Math.max(0, Math.min(255, 127 + height * 105));
    bumpData[i + 2] = Math.max(0, Math.min(255, 127 + height * 105));
    
    // Roughness Map
    roughData[i] = Math.max(0, Math.min(255, roughness * 255));
    roughData[i + 1] = Math.max(0, Math.min(255, roughness * 255));
    roughData[i + 2] = Math.max(0, Math.min(255, roughness * 255));
    
    // Metalness Map
    metalData[i] = Math.max(0, Math.min(255, metalness * 255));

// --------------------------------

    // Roughness inside craters (extremely dry rough cosmic dust)
    roughCtx.fillStyle = 'rgb(250, 250, 250)'; 
    roughCtx.beginPath(); roughCtx.arc(cx, cy, r * 0.78, 0, Math.PI * 2); roughCtx.fill();

    // Metalness inside craters (zero metallic content)
    metalCtx.fillStyle = 'rgb(0, 0, 0)';
    metalCtx.beginPath(); metalCtx.arc(cx, cy, r * 0.78, 0, Math.PI * 2); metalCtx.fill();
  }

  
  const mapTex = new THREE.CanvasTexture(colCanvas);
  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  const roughTex = new THREE.CanvasTexture(roughCanvas);
  const metalTex = new THREE.CanvasTexture(metalCanvas);
  
  mapTex.wrapS = THREE.RepeatWrapping; mapTex.wrapT = THREE.RepeatWrapping;
  bumpTex.wrapS = THREE.RepeatWrapping; bumpTex.wrapT = THREE.RepeatWrapping;
  roughTex.wrapS = THREE.RepeatWrapping; roughTex.wrapT = THREE.RepeatWrapping;
  metalTex.wrapS = THREE.RepeatWrapping; metalTex.wrapT = THREE.RepeatWrapping;
  
  const maps = {
    map: mapTex,
    bumpMap: bumpTex,
    roughnessMap: roughTex,
    metalnessMap: metalTex,
  };
  mapCache.set(colorHex, maps);
  return maps;
}

// Generate a soft radial glow circular starlight texture to prevent square particles
function createStarTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.25, 'rgba(235, 245, 255, 0.85)');
    grad.addColorStop(0.55, 'rgba(160, 200, 255, 0.35)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 16, 16);
  }
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

// Helper to generate a procedural high-fidelity lens flare or radial starlight gradient
function createFlareTexture(type: 'radial' | 'horizontal'): THREE.Texture {
  const canvas = document.createElement('canvas');
  if (type === 'radial') {
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const cx = 512;
      const cy = 512;
      
      // Clear with soft black to support blend operations
      ctx.fillStyle = 'rgba(0, 0, 0, 1)';
      ctx.fillRect(0, 0, 1024, 1024);
      
      // Base radial solar glow
      const baseGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 512);
      baseGrad.addColorStop(0, '#ffffff');
      baseGrad.addColorStop(0.05, '#fff6e0'); // Hot white-yellow
      baseGrad.addColorStop(0.12, '#ffaa00'); // Hot gold
      baseGrad.addColorStop(0.25, 'rgba(255, 80, 0, 0.75)'); // Intense red-orange
      baseGrad.addColorStop(0.5, 'rgba(180, 30, 0, 0.35)'); // Deep crimson
      baseGrad.addColorStop(0.8, 'rgba(0, 150, 200, 0.15)'); // Outer cool cyan halo matching attachment!
      baseGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, 1024, 1024);
      
      // Draw detailed concentric plasma filaments (as represented in the golden attachment bubble)
      const numRings = 24;
      ctx.globalCompositeOperation = 'screen';
      for (let rIdx = 0; rIdx < numRings; rIdx++) {
        const radius = 80 + rIdx * 14;
        const opacity = 0.15 + (1 - rIdx / numRings) * 0.45;
        
        ctx.strokeStyle = `rgba(${255 - rIdx * 3}, ${160 - rIdx * 4}, ${40 - rIdx * 2}, ${opacity})`;
        ctx.lineWidth = 1.5 + Math.random() * 2.5;
        ctx.beginPath();
        
        const numPoints = 80;
        for (let pIdx = 0; pIdx <= numPoints; pIdx++) {
          const angle = (pIdx / numPoints) * Math.PI * 2;
          // Add complex wavy frequency offsets matching the organic plasma turbulence
          const noiseFactor = Math.sin(angle * 7.0 + rIdx * 1.5) * 4.5 + Math.cos(angle * 12.0) * 2.0;
          const px = cx + Math.cos(angle) * (radius + noiseFactor);
          const py = cy + Math.sin(angle) * (radius + noiseFactor);
          if (pIdx === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      }
      
      // Overlay high frequency stardust sparks/burst radial lines for volumetric reality
      const numSpurs = 120;
      for (let sIdx = 0; sIdx < numSpurs; sIdx++) {
        const angle = Math.random() * Math.PI * 2;
        const len = 100 + Math.random() * 220;
        const targetX = cx + Math.cos(angle) * len;

// --------------------------------

  
  const maps = {
    map: mapTex,
    bumpMap: bumpTex,
    roughnessMap: roughTex,
    metalnessMap: metalTex,
  };
  mapCache.set(colorHex, maps);
  return maps;
}

// Generate a soft radial glow circular starlight texture to prevent square particles
function createStarTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.25, 'rgba(235, 245, 255, 0.85)');
    grad.addColorStop(0.55, 'rgba(160, 200, 255, 0.35)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 16, 16);
  }
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

// Helper to generate a procedural high-fidelity lens flare or radial starlight gradient
function createFlareTexture(type: 'radial' | 'horizontal'): THREE.Texture {
  const canvas = document.createElement('canvas');
  if (type === 'radial') {
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const cx = 512;
      const cy = 512;
      
      // Clear with soft black to support blend operations
      ctx.fillStyle = 'rgba(0, 0, 0, 1)';
      ctx.fillRect(0, 0, 1024, 1024);
      
      // Base radial solar glow
      const baseGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 512);
      baseGrad.addColorStop(0, '#ffffff');
      baseGrad.addColorStop(0.05, '#fff6e0'); // Hot white-yellow
      baseGrad.addColorStop(0.12, '#ffaa00'); // Hot gold
      baseGrad.addColorStop(0.25, 'rgba(255, 80, 0, 0.75)'); // Intense red-orange
      baseGrad.addColorStop(0.5, 'rgba(180, 30, 0, 0.35)'); // Deep crimson
      baseGrad.addColorStop(0.8, 'rgba(0, 150, 200, 0.15)'); // Outer cool cyan halo matching attachment!
      baseGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, 1024, 1024);
      
      // Draw detailed concentric plasma filaments (as represented in the golden attachment bubble)
      const numRings = 24;
      ctx.globalCompositeOperation = 'screen';
      for (let rIdx = 0; rIdx < numRings; rIdx++) {
        const radius = 80 + rIdx * 14;
        const opacity = 0.15 + (1 - rIdx / numRings) * 0.45;
        
        ctx.strokeStyle = `rgba(${255 - rIdx * 3}, ${160 - rIdx * 4}, ${40 - rIdx * 2}, ${opacity})`;
        ctx.lineWidth = 1.5 + Math.random() * 2.5;
        ctx.beginPath();
        
        const numPoints = 80;
        for (let pIdx = 0; pIdx <= numPoints; pIdx++) {
          const angle = (pIdx / numPoints) * Math.PI * 2;
          // Add complex wavy frequency offsets matching the organic plasma turbulence
          const noiseFactor = Math.sin(angle * 7.0 + rIdx * 1.5) * 4.5 + Math.cos(angle * 12.0) * 2.0;
          const px = cx + Math.cos(angle) * (radius + noiseFactor);
          const py = cy + Math.sin(angle) * (radius + noiseFactor);
          if (pIdx === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      }
      
      // Overlay high frequency stardust sparks/burst radial lines for volumetric reality
      const numSpurs = 120;
      for (let sIdx = 0; sIdx < numSpurs; sIdx++) {
        const angle = Math.random() * Math.PI * 2;
        const len = 100 + Math.random() * 220;
        const targetX = cx + Math.cos(angle) * len;
        const targetY = cy + Math.sin(angle) * len;
        const opacity = 0.08 + Math.random() * 0.15;
        
        const spurGrad = ctx.createLinearGradient(cx, cy, targetX, targetY);
        spurGrad.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
        spurGrad.addColorStop(0.3, 'rgba(255, 140, 20, 0.2)');
        spurGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.strokeStyle = spurGrad;
        ctx.lineWidth = 0.5 + Math.random() * 1.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(targetX, targetY);
        ctx.stroke();
      }
    }
  } else {
    // Horizontal anamorphic light beam matching the attachment exactly
    canvas.width = 2048;

// --------------------------------

      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, 1024, 1024);
      
      // Draw detailed concentric plasma filaments (as represented in the golden attachment bubble)
      const numRings = 24;
      ctx.globalCompositeOperation = 'screen';
      for (let rIdx = 0; rIdx < numRings; rIdx++) {
        const radius = 80 + rIdx * 14;
        const opacity = 0.15 + (1 - rIdx / numRings) * 0.45;
        
        ctx.strokeStyle = `rgba(${255 - rIdx * 3}, ${160 - rIdx * 4}, ${40 - rIdx * 2}, ${opacity})`;
        ctx.lineWidth = 1.5 + Math.random() * 2.5;
        ctx.beginPath();
        
        const numPoints = 80;
        for (let pIdx = 0; pIdx <= numPoints; pIdx++) {
          const angle = (pIdx / numPoints) * Math.PI * 2;
          // Add complex wavy frequency offsets matching the organic plasma turbulence
          const noiseFactor = Math.sin(angle * 7.0 + rIdx * 1.5) * 4.5 + Math.cos(angle * 12.0) * 2.0;
          const px = cx + Math.cos(angle) * (radius + noiseFactor);
          const py = cy + Math.sin(angle) * (radius + noiseFactor);
          if (pIdx === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      }
      
      // Overlay high frequency stardust sparks/burst radial lines for volumetric reality
      const numSpurs = 120;
      for (let sIdx = 0; sIdx < numSpurs; sIdx++) {
        const angle = Math.random() * Math.PI * 2;
        const len = 100 + Math.random() * 220;
        const targetX = cx + Math.cos(angle) * len;
        const targetY = cy + Math.sin(angle) * len;
        const opacity = 0.08 + Math.random() * 0.15;
        
        const spurGrad = ctx.createLinearGradient(cx, cy, targetX, targetY);
        spurGrad.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
        spurGrad.addColorStop(0.3, 'rgba(255, 140, 20, 0.2)');
        spurGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.strokeStyle = spurGrad;
        ctx.lineWidth = 0.5 + Math.random() * 1.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(targetX, targetY);
        ctx.stroke();
      }
    }
  } else {
    // Horizontal anamorphic light beam matching the attachment exactly
    canvas.width = 2048;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const cw = 2048;
      const ch = 256;
      
      // Horizontal fade linear streak
      const grad = ctx.createLinearGradient(0, ch / 2, cw, ch / 2);
      grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      grad.addColorStop(0.2, 'rgba(0, 160, 255, 0.0)');
      grad.addColorStop(0.35, 'rgba(0, 200, 255, 0.25)'); // Glowing cyan sides
      grad.addColorStop(0.46, 'rgba(130, 240, 255, 0.8)'); // Extreme hot cyan core side
      grad.addColorStop(0.5, 'rgba(255, 255, 255, 1.0)');   // Blinding white center focus
      grad.addColorStop(0.54, 'rgba(130, 240, 255, 0.8)');
      grad.addColorStop(0.65, 'rgba(0, 200, 255, 0.25)');
      grad.addColorStop(0.8, 'rgba(0, 160, 255, 0.0)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = grad;
      ctx.fillRect(0, ch / 2 - 40, cw, 80);
      
      // Sharp, intense central beam overlay
      const beamGrad = ctx.createRadialGradient(cw / 2, ch / 2, 0, cw / 2, ch / 2, 80);
      beamGrad.addColorStop(0, '#ffffff');
      beamGrad.addColorStop(0.2, 'rgba(255, 255, 255, 1.0)');
      beamGrad.addColorStop(0.6, 'rgba(0, 242, 255, 0.4)');
      beamGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = beamGrad;
      ctx.globalCompositeOperation = 'screen';
      ctx.fillRect(cw / 2 - 200, ch / 2 - 100, 400, 200);
      
      // Add extra vertical pinch and glare focus overlay
      const radialGrad = ctx.createLinearGradient(cw / 2, 0, cw / 2, ch);
      radialGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      radialGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.95)');
      radialGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = radialGrad;
      ctx.fillRect(0, ch / 2 - 12, cw, 24);
    }
  }
  
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// Helper to generate a sharp glowing 2D shockwave ring texture
function createShockwaveTexture(): THREE.Texture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = 512;

// --------------------------------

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
        'rgba(0, 0, 0, 0)',
      ]);
    } else {
      // High-energy cyan ionized stellar wind, oxygen-III turquoise gas clouds
      drawCloudCluster(512, 512, 360, [
        'rgba(6, 182, 212, 0.42)',    // ionized cyan glow
        'rgba(14, 116, 144, 0.26)',   // turquoise O-III emissions
        'rgba(30, 58, 138, 0.10)',    // deep background blue absorption
      ]);
      drawCloudCluster(420, 600, 240, [
        'rgba(45, 212, 191, 0.35)',   // bright teal wind channels
        'rgba(6, 182, 212, 0.18)',    // cyanish dust layers
        'rgba(0, 0, 0, 0)',
      ]);
    }

    // Overlay fine high-frequency structures representing interstellar filaments & high density dust bands
    ctx.strokeStyle = type === 'violet' ? 'rgba(168, 85, 247, 0.15)' : type === 'orange' ? 'rgba(251, 146, 60, 0.15)' : 'rgba(45, 212, 191, 0.18)';
    ctx.lineWidth = 1.0;
    for (let f = 0; f < 8; f++) {
      ctx.beginPath();
      let x = Math.random() * 200 + 412;

// --------------------------------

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
        'rgba(0, 0, 0, 0)',
      ]);
    } else {
      // High-energy cyan ionized stellar wind, oxygen-III turquoise gas clouds
      drawCloudCluster(512, 512, 360, [
        'rgba(6, 182, 212, 0.42)',    // ionized cyan glow
        'rgba(14, 116, 144, 0.26)',   // turquoise O-III emissions
        'rgba(30, 58, 138, 0.10)',    // deep background blue absorption
      ]);
      drawCloudCluster(420, 600, 240, [
        'rgba(45, 212, 191, 0.35)',   // bright teal wind channels
        'rgba(6, 182, 212, 0.18)',    // cyanish dust layers
        'rgba(0, 0, 0, 0)',
      ]);
    }

    // Overlay fine high-frequency structures representing interstellar filaments & high density dust bands
    ctx.strokeStyle = type === 'violet' ? 'rgba(168, 85, 247, 0.15)' : type === 'orange' ? 'rgba(251, 146, 60, 0.15)' : 'rgba(45, 212, 191, 0.18)';
    ctx.lineWidth = 1.0;
    for (let f = 0; f < 8; f++) {
      ctx.beginPath();
      let x = Math.random() * 200 + 412;
      let y = Math.random() * 200 + 412;
      ctx.moveTo(x, y);
      for (let s = 0; s < 12; s++) {
        x += (Math.random() - 0.5) * 80;
        y += (Math.random() - 0.5) * 80;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Overlay stellar nursery micro stardust grains (thousands of tiny stars representing cinematic exposure)
    for (let s = 0; s < 160; s++) {
      const sx = Math.random() * 1024;
      const sy = Math.random() * 1024;
      const r = Math.random() * 1.5;
      const opacity = 0.15 + Math.random() * 0.75;
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// Stable static colors for the thermology cooling animation
const COOL_BASE_COLOR = new THREE.Color(0x030305);
const HOT_HEAT_COLOR = new THREE.Color(0xffaa22);
const EMISSIVE_CYAN_COLOR = new THREE.Color(0x00f2ff);
const EMISSIVE_WHITE_COLOR = new THREE.Color(0xffffff);

export const ThreeScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const {
    phase,
    pilotConfig,
    telemetry,
    opticMode,
    filterEffect,
    screenShake,
    setPhase,
    addTelemetryLog,
    addError,
    triggerScreenShake,
    updateTelemetry,
    setLoadingProgress,
    spotlightActive,
    spotlightIntensity,
    spotlightColor,
    spotlightAngle,
  } = useAppState();


// --------------------------------

    } else {
      // High-energy cyan ionized stellar wind, oxygen-III turquoise gas clouds
      drawCloudCluster(512, 512, 360, [
        'rgba(6, 182, 212, 0.42)',    // ionized cyan glow
        'rgba(14, 116, 144, 0.26)',   // turquoise O-III emissions
        'rgba(30, 58, 138, 0.10)',    // deep background blue absorption
      ]);
      drawCloudCluster(420, 600, 240, [
        'rgba(45, 212, 191, 0.35)',   // bright teal wind channels
        'rgba(6, 182, 212, 0.18)',    // cyanish dust layers
        'rgba(0, 0, 0, 0)',
      ]);
    }

    // Overlay fine high-frequency structures representing interstellar filaments & high density dust bands
    ctx.strokeStyle = type === 'violet' ? 'rgba(168, 85, 247, 0.15)' : type === 'orange' ? 'rgba(251, 146, 60, 0.15)' : 'rgba(45, 212, 191, 0.18)';
    ctx.lineWidth = 1.0;
    for (let f = 0; f < 8; f++) {
      ctx.beginPath();
      let x = Math.random() * 200 + 412;
      let y = Math.random() * 200 + 412;
      ctx.moveTo(x, y);
      for (let s = 0; s < 12; s++) {
        x += (Math.random() - 0.5) * 80;
        y += (Math.random() - 0.5) * 80;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Overlay stellar nursery micro stardust grains (thousands of tiny stars representing cinematic exposure)
    for (let s = 0; s < 160; s++) {
      const sx = Math.random() * 1024;
      const sy = Math.random() * 1024;
      const r = Math.random() * 1.5;
      const opacity = 0.15 + Math.random() * 0.75;
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// Stable static colors for the thermology cooling animation
const COOL_BASE_COLOR = new THREE.Color(0x030305);
const HOT_HEAT_COLOR = new THREE.Color(0xffaa22);
const EMISSIVE_CYAN_COLOR = new THREE.Color(0x00f2ff);
const EMISSIVE_WHITE_COLOR = new THREE.Color(0xffffff);

export const ThreeScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const {
    phase,
    pilotConfig,
    telemetry,
    opticMode,
    filterEffect,
    screenShake,
    setPhase,
    addTelemetryLog,
    addError,
    triggerScreenShake,
    updateTelemetry,
    setLoadingProgress,
    spotlightActive,
    spotlightIntensity,
    spotlightColor,
    spotlightAngle,
  } = useAppState();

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

// --------------------------------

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
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Beautiful high-fidelity soft shadows

// --------------------------------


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

// --------------------------------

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

// --------------------------------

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

// --------------------------------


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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;


// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;

// --------------------------------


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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;

// --------------------------------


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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

// --------------------------------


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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));


// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

    const warpMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

    const warpMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

    const warpMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0, // Fades in smoothly as speed/acceleration increases

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

    const warpMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0, // Fades in smoothly as speed/acceleration increases
      blending: THREE.AdditiveBlending,

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

    const warpMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0, // Fades in smoothly as speed/acceleration increases
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const warpLines = new THREE.LineSegments(warpGeometry, warpMaterial);

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

    const warpMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0, // Fades in smoothly as speed/acceleration increases
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const warpLines = new THREE.LineSegments(warpGeometry, warpMaterial);
    scene.add(warpLines);

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

    const warpMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0, // Fades in smoothly as speed/acceleration increases
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const warpLines = new THREE.LineSegments(warpGeometry, warpMaterial);
    scene.add(warpLines);
    warpLinesRef.current = warpLines;


// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

    const warpMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0, // Fades in smoothly as speed/acceleration increases
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const warpLines = new THREE.LineSegments(warpGeometry, warpMaterial);
    scene.add(warpLines);
    warpLinesRef.current = warpLines;

    // 2. Add Lattice Grid (Hidden until activated)
    const gridHelper = new THREE.GridHelper(100, 50, 0x00f2ff, 0x002244);
    gridHelper.position.set(0, -2, -20);

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

    const warpMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0, // Fades in smoothly as speed/acceleration increases
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const warpLines = new THREE.LineSegments(warpGeometry, warpMaterial);
    scene.add(warpLines);
    warpLinesRef.current = warpLines;

    // 2. Add Lattice Grid (Hidden until activated)
    const gridHelper = new THREE.GridHelper(100, 50, 0x00f2ff, 0x002244);
    gridHelper.position.set(0, -2, -20);
    gridHelper.visible = false;
    scene.add(gridHelper);
    gridHelperRef.current = gridHelper;

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

    const warpMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0, // Fades in smoothly as speed/acceleration increases
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const warpLines = new THREE.LineSegments(warpGeometry, warpMaterial);
    scene.add(warpLines);
    warpLinesRef.current = warpLines;

    // 2. Add Lattice Grid (Hidden until activated)
    const gridHelper = new THREE.GridHelper(100, 50, 0x00f2ff, 0x002244);
    gridHelper.position.set(0, -2, -20);
    gridHelper.visible = false;
    scene.add(gridHelper);
    gridHelperRef.current = gridHelper;

    // 2A. Ultra-dense Interstellar Dust Clouds (Multispectral nebular particulate points)
    const dustCount = 1000;
    const dustGeometry = new THREE.BufferGeometry();

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

    const warpMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0, // Fades in smoothly as speed/acceleration increases
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const warpLines = new THREE.LineSegments(warpGeometry, warpMaterial);
    scene.add(warpLines);
    warpLinesRef.current = warpLines;

    // 2. Add Lattice Grid (Hidden until activated)
    const gridHelper = new THREE.GridHelper(100, 50, 0x00f2ff, 0x002244);
    gridHelper.position.set(0, -2, -20);
    gridHelper.visible = false;
    scene.add(gridHelper);
    gridHelperRef.current = gridHelper;

    // 2A. Ultra-dense Interstellar Dust Clouds (Multispectral nebular particulate points)
    const dustCount = 1000;
    const dustGeometry = new THREE.BufferGeometry();
    const dustCoords = new Float32Array(dustCount * 3);

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

    const warpMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0, // Fades in smoothly as speed/acceleration increases
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const warpLines = new THREE.LineSegments(warpGeometry, warpMaterial);
    scene.add(warpLines);
    warpLinesRef.current = warpLines;

    // 2. Add Lattice Grid (Hidden until activated)
    const gridHelper = new THREE.GridHelper(100, 50, 0x00f2ff, 0x002244);
    gridHelper.position.set(0, -2, -20);
    gridHelper.visible = false;
    scene.add(gridHelper);
    gridHelperRef.current = gridHelper;

    // 2A. Ultra-dense Interstellar Dust Clouds (Multispectral nebular particulate points)
    const dustCount = 1000;
    const dustGeometry = new THREE.BufferGeometry();
    const dustCoords = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

    const warpMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0, // Fades in smoothly as speed/acceleration increases
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const warpLines = new THREE.LineSegments(warpGeometry, warpMaterial);
    scene.add(warpLines);
    warpLinesRef.current = warpLines;

    // 2. Add Lattice Grid (Hidden until activated)
    const gridHelper = new THREE.GridHelper(100, 50, 0x00f2ff, 0x002244);
    gridHelper.position.set(0, -2, -20);
    gridHelper.visible = false;
    scene.add(gridHelper);
    gridHelperRef.current = gridHelper;

    // 2A. Ultra-dense Interstellar Dust Clouds (Multispectral nebular particulate points)
    const dustCount = 1000;
    const dustGeometry = new THREE.BufferGeometry();
    const dustCoords = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount * 3; i += 3) {
      dustCoords[i] = (Math.random() - 0.5) * 150;     // X
      dustCoords[i + 1] = (Math.random() - 0.5) * 150; // Y
      dustCoords[i + 2] = (Math.random() - 0.5) * 200 - 100; // Z
      const mixedColor = new THREE.Color().setHSL(0.55 + Math.random() * 0.12, 0.95, 0.45);

// --------------------------------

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
      warpCoords[idx + 4] = y;
      warpCoords[idx + 5] = z;

      // Classify beautiful spectral core-color trails
      const prob = Math.random();
      let r = 1.0, g = 1.0, b = 1.0;
      if (prob < 0.35) {
        // Bright cyan plasma tails
        r = 0.15; g = 0.90; b = 1.0;
      } else if (prob < 0.65) {
        // High-energy deep sapphire blue
        r = 0.10; g = 0.45; b = 1.0;
      } else if (prob < 0.85) {
        // Intense thermonuclear golden/amber orange
        r = 1.0; g = 0.65; b = 0.20;
      }
      
      // Head color (fully radiant)
      warpColors[idx] = r;
      warpColors[idx + 1] = g;
      warpColors[idx + 2] = b;

      // Tail color (slow fade out to create real trailing dynamic gradient)
      warpColors[idx + 3] = r * 0.12;
      warpColors[idx + 4] = g * 0.12;
      warpColors[idx + 5] = b * 0.12;
    }

    warpGeometry.setAttribute('position', new THREE.BufferAttribute(warpCoords, 3));
    warpGeometry.setAttribute('color', new THREE.BufferAttribute(warpColors, 3));

    const warpMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.0, // Fades in smoothly as speed/acceleration increases
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const warpLines = new THREE.LineSegments(warpGeometry, warpMaterial);
    scene.add(warpLines);
    warpLinesRef.current = warpLines;

    // 2. Add Lattice Grid (Hidden until activated)
    const gridHelper = new THREE.GridHelper(100, 50, 0x00f2ff, 0x002244);
    gridHelper.position.set(0, -2, -20);
    gridHelper.visible = false;
    scene.add(gridHelper);
    gridHelperRef.current = gridHelper;

    // 2A. Ultra-dense Interstellar Dust Clouds (Multispectral nebular particulate points)
    const dustCount = 1000;
    const dustGeometry = new THREE.BufferGeometry();
    const dustCoords = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount * 3; i += 3) {
      dustCoords[i] = (Math.random() - 0.5) * 150;     // X
      dustCoords[i + 1] = (Math.random() - 0.5) * 150; // Y
      dustCoords[i + 2] = (Math.random() - 0.5) * 200 - 100; // Z
      const mixedColor = new THREE.Color().setHSL(0.55 + Math.random() * 0.12, 0.95, 0.45);
      dustColors[i] = mixedColor.r;
      dustColors[i + 1] = mixedColor.g;
      dustColors[i + 2] = mixedColor.b;
    }
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustCoords, 3));
    dustGeometry.setAttribute('color', new THREE.BufferAttribute(dustColors, 3));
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

// --------------------------------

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
      opacity: 0.85,
    });
    const outerCore = new THREE.Mesh(outerGeom, outerMat);
    coreGroup.add(outerCore);

    // Inner core sphere - Thermodynamic plasma node
    const innerGeom = new THREE.IcosahedronGeometry(0.8, 0);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x030305,
      metalness: 1.0,

// --------------------------------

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
        keyLight.color.setHex(0x000000);
        keyLight.intensity = 0.0;
        fillLight.intensity = 0.0;
        rimLight.intensity = 0.0;
      } else {
        // STD OPTIC
        scene.background = new THREE.Color(0x000103);
        ambientLight.color.setHex(0x111622); // Moody dark slate blue for deep shadows
        ambientLight.intensity = 0.08;       // Down from 1.8 for extreme space shadow contrast
        keyLight.color.setHex(0xffedd5);     // Radiant, warm natural star (Sun)
        keyLight.intensity = 18.0;           // Massive key luminance
        fillLight.color.setHex(0x2efaff);    // Cool stardust color bounce
        fillLight.intensity = 0.85;           // Subtle fill details
        rimLight.color.setHex(0xe9d5ff);     // Lavender stardust atmospheric bounds
        rimLight.intensity = 1.4;
      }

      // Handle filter overlay with an elegant state-preserving cache
      if (currentFilter === 'GHOST') {
        scene.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((mat: any) => {
              if (mat.userData === undefined) mat.userData = {};
              if (mat.userData.origTransparent === undefined) {
                mat.userData.origTransparent = mat.transparent || false;
                mat.userData.origWireframe = mat.wireframe || false;
                mat.userData.origOpacity = mat.opacity !== undefined ? mat.opacity : 1.0;
              }
              mat.wireframe = true;
              mat.transparent = true;

// --------------------------------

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
        keyLight.color.setHex(0x000000);
        keyLight.intensity = 0.0;
        fillLight.intensity = 0.0;
        rimLight.intensity = 0.0;
      } else {
        // STD OPTIC
        scene.background = new THREE.Color(0x000103);
        ambientLight.color.setHex(0x111622); // Moody dark slate blue for deep shadows
        ambientLight.intensity = 0.08;       // Down from 1.8 for extreme space shadow contrast
        keyLight.color.setHex(0xffedd5);     // Radiant, warm natural star (Sun)
        keyLight.intensity = 18.0;           // Massive key luminance
        fillLight.color.setHex(0x2efaff);    // Cool stardust color bounce
        fillLight.intensity = 0.85;           // Subtle fill details
        rimLight.color.setHex(0xe9d5ff);     // Lavender stardust atmospheric bounds
        rimLight.intensity = 1.4;
      }

      // Handle filter overlay with an elegant state-preserving cache
      if (currentFilter === 'GHOST') {
        scene.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((mat: any) => {
              if (mat.userData === undefined) mat.userData = {};
              if (mat.userData.origTransparent === undefined) {
                mat.userData.origTransparent = mat.transparent || false;
                mat.userData.origWireframe = mat.wireframe || false;
                mat.userData.origOpacity = mat.opacity !== undefined ? mat.opacity : 1.0;
              }
              mat.wireframe = true;
              mat.transparent = true;
              mat.opacity = 0.35;
            });
          }
        });
      } else {
        scene.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((mat: any) => {
              if (mat.userData && mat.userData.origTransparent !== undefined) {
                mat.transparent = mat.userData.origTransparent;
                mat.wireframe = mat.userData.origWireframe;
                mat.opacity = mat.userData.origOpacity;
              }
            });
          }
        });
      }

      // Lattice Filter Mode
      gridHelper.visible = (currentFilter === 'LATTICE');

      // Sync color overrides for HUD theme colors
      outerMat.color.copy(activeColor);
      gridHelper.material.color.copy(activeColor);
      tunnelRingsList.forEach((r) => r.material.color.copy(activeColor));
      if (gateMeshRef.current) {
        gateMeshRef.current.children.forEach((meshChild) => {
          if (meshChild instanceof THREE.Mesh) {
            meshChild.material.color.copy(activeColor);
          }
        });
      }

      // Rotate cosmic nebular dust & procedural nebula planes
      if (dustClouds) {
        dustClouds.rotation.y += 0.0002;
        dustClouds.rotation.x += 0.0001;
      }
      const nebPlane1 = scene.getObjectByName('nebula_plane_1');
      const nebPlane2 = scene.getObjectByName('nebula_plane_2');
      const nebPlane3 = scene.getObjectByName('nebula_plane_3');
      if (nebPlane1) nebPlane1.rotation.z += 0.015 * delta;
      if (nebPlane2) nebPlane2.rotation.z -= 0.010 * delta;
      if (nebPlane3) nebPlane3.rotation.z += 0.006 * delta;

      // 1. ACTIVE COCKPIT VIEW & CONTINUOUS FLIGHT SIMULATION (BOOT, INIT, and FLIGHT)
      if (currentPhase === 'BOOT' || currentPhase === 'INIT' || currentPhase === 'FLIGHT') {
        // Handle Active Pilot Ship Directional Maneuvering Controls (WASD / Arrows) (Damped Physics)
        const kp = keysPressedRef.current;
        const steerStrength = 4.5;
        if (currentPhase === 'FLIGHT') {
          if (kp['KeyA'] || kp['ArrowLeft']) shipVelocityRef.current.x -= steerStrength * delta;
          if (kp['KeyD'] || kp['ArrowRight']) shipVelocityRef.current.x += steerStrength * delta;
          if (kp['KeyW'] || kp['ArrowUp']) shipVelocityRef.current.y += steerStrength * delta;
          if (kp['KeyS'] || kp['ArrowDown']) shipVelocityRef.current.y -= steerStrength * delta;
        }
        

// --------------------------------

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
        keyLight.color.setHex(0x000000);
        keyLight.intensity = 0.0;
        fillLight.intensity = 0.0;
        rimLight.intensity = 0.0;
      } else {
        // STD OPTIC
        scene.background = new THREE.Color(0x000103);
        ambientLight.color.setHex(0x111622); // Moody dark slate blue for deep shadows
        ambientLight.intensity = 0.08;       // Down from 1.8 for extreme space shadow contrast
        keyLight.color.setHex(0xffedd5);     // Radiant, warm natural star (Sun)
        keyLight.intensity = 18.0;           // Massive key luminance
        fillLight.color.setHex(0x2efaff);    // Cool stardust color bounce
        fillLight.intensity = 0.85;           // Subtle fill details
        rimLight.color.setHex(0xe9d5ff);     // Lavender stardust atmospheric bounds
        rimLight.intensity = 1.4;
      }

      // Handle filter overlay with an elegant state-preserving cache
      if (currentFilter === 'GHOST') {
        scene.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((mat: any) => {
              if (mat.userData === undefined) mat.userData = {};
              if (mat.userData.origTransparent === undefined) {
                mat.userData.origTransparent = mat.transparent || false;
                mat.userData.origWireframe = mat.wireframe || false;
                mat.userData.origOpacity = mat.opacity !== undefined ? mat.opacity : 1.0;
              }
              mat.wireframe = true;
              mat.transparent = true;
              mat.opacity = 0.35;
            });
          }
        });
      } else {
        scene.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((mat: any) => {
              if (mat.userData && mat.userData.origTransparent !== undefined) {
                mat.transparent = mat.userData.origTransparent;
                mat.wireframe = mat.userData.origWireframe;
                mat.opacity = mat.userData.origOpacity;
              }
            });
          }
        });
      }

      // Lattice Filter Mode
      gridHelper.visible = (currentFilter === 'LATTICE');

      // Sync color overrides for HUD theme colors
      outerMat.color.copy(activeColor);
      gridHelper.material.color.copy(activeColor);
      tunnelRingsList.forEach((r) => r.material.color.copy(activeColor));
      if (gateMeshRef.current) {
        gateMeshRef.current.children.forEach((meshChild) => {
          if (meshChild instanceof THREE.Mesh) {
            meshChild.material.color.copy(activeColor);
          }
        });
      }

      // Rotate cosmic nebular dust & procedural nebula planes
      if (dustClouds) {
        dustClouds.rotation.y += 0.0002;
        dustClouds.rotation.x += 0.0001;
      }
      const nebPlane1 = scene.getObjectByName('nebula_plane_1');
      const nebPlane2 = scene.getObjectByName('nebula_plane_2');
      const nebPlane3 = scene.getObjectByName('nebula_plane_3');
      if (nebPlane1) nebPlane1.rotation.z += 0.015 * delta;
      if (nebPlane2) nebPlane2.rotation.z -= 0.010 * delta;
      if (nebPlane3) nebPlane3.rotation.z += 0.006 * delta;

      // 1. ACTIVE COCKPIT VIEW & CONTINUOUS FLIGHT SIMULATION (BOOT, INIT, and FLIGHT)
      if (currentPhase === 'BOOT' || currentPhase === 'INIT' || currentPhase === 'FLIGHT') {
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

// --------------------------------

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
        keyLight.color.setHex(0x000000);
        keyLight.intensity = 0.0;
        fillLight.intensity = 0.0;
        rimLight.intensity = 0.0;
      } else {
        // STD OPTIC
        scene.background = new THREE.Color(0x000103);
        ambientLight.color.setHex(0x111622); // Moody dark slate blue for deep shadows
        ambientLight.intensity = 0.08;       // Down from 1.8 for extreme space shadow contrast
        keyLight.color.setHex(0xffedd5);     // Radiant, warm natural star (Sun)
        keyLight.intensity = 18.0;           // Massive key luminance
        fillLight.color.setHex(0x2efaff);    // Cool stardust color bounce
        fillLight.intensity = 0.85;           // Subtle fill details
        rimLight.color.setHex(0xe9d5ff);     // Lavender stardust atmospheric bounds
        rimLight.intensity = 1.4;
      }

      // Handle filter overlay with an elegant state-preserving cache
      if (currentFilter === 'GHOST') {
        scene.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((mat: any) => {
              if (mat.userData === undefined) mat.userData = {};
              if (mat.userData.origTransparent === undefined) {
                mat.userData.origTransparent = mat.transparent || false;
                mat.userData.origWireframe = mat.wireframe || false;
                mat.userData.origOpacity = mat.opacity !== undefined ? mat.opacity : 1.0;
              }
              mat.wireframe = true;
              mat.transparent = true;
              mat.opacity = 0.35;
            });
          }
        });
      } else {
        scene.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((mat: any) => {
              if (mat.userData && mat.userData.origTransparent !== undefined) {
                mat.transparent = mat.userData.origTransparent;
                mat.wireframe = mat.userData.origWireframe;
                mat.opacity = mat.userData.origOpacity;
              }
            });
          }
        });
      }

      // Lattice Filter Mode
      gridHelper.visible = (currentFilter === 'LATTICE');

      // Sync color overrides for HUD theme colors
      outerMat.color.copy(activeColor);
      gridHelper.material.color.copy(activeColor);
      tunnelRingsList.forEach((r) => r.material.color.copy(activeColor));
      if (gateMeshRef.current) {
        gateMeshRef.current.children.forEach((meshChild) => {
          if (meshChild instanceof THREE.Mesh) {
            meshChild.material.color.copy(activeColor);
          }
        });
      }

      // Rotate cosmic nebular dust & procedural nebula planes
      if (dustClouds) {
        dustClouds.rotation.y += 0.0002;
        dustClouds.rotation.x += 0.0001;
      }
      const nebPlane1 = scene.getObjectByName('nebula_plane_1');
      const nebPlane2 = scene.getObjectByName('nebula_plane_2');
      const nebPlane3 = scene.getObjectByName('nebula_plane_3');
      if (nebPlane1) nebPlane1.rotation.z += 0.015 * delta;
      if (nebPlane2) nebPlane2.rotation.z -= 0.010 * delta;
      if (nebPlane3) nebPlane3.rotation.z += 0.006 * delta;

      // 1. ACTIVE COCKPIT VIEW & CONTINUOUS FLIGHT SIMULATION (BOOT, INIT, and FLIGHT)
      if (currentPhase === 'BOOT' || currentPhase === 'INIT' || currentPhase === 'FLIGHT') {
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

// --------------------------------

      const nebPlane3 = scene.getObjectByName('nebula_plane_3');
      if (nebPlane1) nebPlane1.rotation.z += 0.015 * delta;
      if (nebPlane2) nebPlane2.rotation.z -= 0.010 * delta;
      if (nebPlane3) nebPlane3.rotation.z += 0.006 * delta;

      // 1. ACTIVE COCKPIT VIEW & CONTINUOUS FLIGHT SIMULATION (BOOT, INIT, and FLIGHT)
      if (currentPhase === 'BOOT' || currentPhase === 'INIT' || currentPhase === 'FLIGHT') {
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

// --------------------------------

      if (nebPlane1) nebPlane1.rotation.z += 0.015 * delta;
      if (nebPlane2) nebPlane2.rotation.z -= 0.010 * delta;
      if (nebPlane3) nebPlane3.rotation.z += 0.006 * delta;

      // 1. ACTIVE COCKPIT VIEW & CONTINUOUS FLIGHT SIMULATION (BOOT, INIT, and FLIGHT)
      if (currentPhase === 'BOOT' || currentPhase === 'INIT' || currentPhase === 'FLIGHT') {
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
            

// --------------------------------

      if (nebPlane2) nebPlane2.rotation.z -= 0.010 * delta;
      if (nebPlane3) nebPlane3.rotation.z += 0.006 * delta;

      // 1. ACTIVE COCKPIT VIEW & CONTINUOUS FLIGHT SIMULATION (BOOT, INIT, and FLIGHT)
      if (currentPhase === 'BOOT' || currentPhase === 'INIT' || currentPhase === 'FLIGHT') {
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

// --------------------------------

      if (nebPlane3) nebPlane3.rotation.z += 0.006 * delta;

      // 1. ACTIVE COCKPIT VIEW & CONTINUOUS FLIGHT SIMULATION (BOOT, INIT, and FLIGHT)
      if (currentPhase === 'BOOT' || currentPhase === 'INIT' || currentPhase === 'FLIGHT') {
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

// --------------------------------

      // 1. ACTIVE COCKPIT VIEW & CONTINUOUS FLIGHT SIMULATION (BOOT, INIT, and FLIGHT)
      if (currentPhase === 'BOOT' || currentPhase === 'INIT' || currentPhase === 'FLIGHT') {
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

// --------------------------------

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

            // 3. Dynamic radial steering parallax drift compensation

// --------------------------------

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

            // 3. Dynamic radial steering parallax drift compensation
            const depthT = (warpPos.array[idx + 2] - (-160)) / (14 - (-160));
            const parallaxFactor = 0.02 + 1.35 * Math.pow(Math.max(0, Math.min(1, depthT)), 1.5);


// --------------------------------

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

            // 3. Dynamic radial steering parallax drift compensation
            const depthT = (warpPos.array[idx + 2] - (-160)) / (14 - (-160));
            const parallaxFactor = 0.02 + 1.35 * Math.pow(Math.max(0, Math.min(1, depthT)), 1.5);

            if (steerX !== 0) {
              const shift = steerX * delta * 7.5 * parallaxFactor;
              warpPos.array[idx] -= shift;
              warpPos.array[idx + 3] -= shift;
            }
            if (steerY !== 0) {

// --------------------------------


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

            // 3. Dynamic radial steering parallax drift compensation
            const depthT = (warpPos.array[idx + 2] - (-160)) / (14 - (-160));
            const parallaxFactor = 0.02 + 1.35 * Math.pow(Math.max(0, Math.min(1, depthT)), 1.5);

            if (steerX !== 0) {
              const shift = steerX * delta * 7.5 * parallaxFactor;
              warpPos.array[idx] -= shift;
              warpPos.array[idx + 3] -= shift;
            }
            if (steerY !== 0) {
              const shift = steerY * delta * 7.5 * parallaxFactor;
              warpPos.array[idx + 1] -= shift;

// --------------------------------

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

            // 3. Dynamic radial steering parallax drift compensation
            const depthT = (warpPos.array[idx + 2] - (-160)) / (14 - (-160));
            const parallaxFactor = 0.02 + 1.35 * Math.pow(Math.max(0, Math.min(1, depthT)), 1.5);

            if (steerX !== 0) {
              const shift = steerX * delta * 7.5 * parallaxFactor;
              warpPos.array[idx] -= shift;
              warpPos.array[idx + 3] -= shift;
            }
            if (steerY !== 0) {
              const shift = steerY * delta * 7.5 * parallaxFactor;
              warpPos.array[idx + 1] -= shift;
              warpPos.array[idx + 4] -= shift;
            }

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
              

// --------------------------------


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

            // 3. Dynamic radial steering parallax drift compensation
            const depthT = (warpPos.array[idx + 2] - (-160)) / (14 - (-160));
            const parallaxFactor = 0.02 + 1.35 * Math.pow(Math.max(0, Math.min(1, depthT)), 1.5);

            if (steerX !== 0) {
              const shift = steerX * delta * 7.5 * parallaxFactor;
              warpPos.array[idx] -= shift;
              warpPos.array[idx + 3] -= shift;
            }
            if (steerY !== 0) {
              const shift = steerY * delta * 7.5 * parallaxFactor;
              warpPos.array[idx + 1] -= shift;
              warpPos.array[idx + 4] -= shift;
            }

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


// --------------------------------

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

// --------------------------------

        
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

// --------------------------------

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

// --------------------------------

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
                  opacity: 0,
                  duration: 6.2,
                  ease: 'power3.out',
                  onComplete: () => {
                    vPlane3.visible = false;
                  }
                });
              }
            });

            gsap.to(vPlane3.scale, {
              x: 2.2,
              y: 2.2,
              duration: 6.6,
              ease: 'power2.out'
            });
          });
        }

        if (vPlane4 && vPlane4.material instanceof THREE.MeshBasicMaterial) {
          const mat4 = vPlane4.material;
          vPlane4.scale.set(0.3, 0.3, 1.0);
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

// --------------------------------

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
    tl.call(() => {
      addTelemetryLog('DIAGNOSTICS: NUCLEATION VECTOR DETECTED... SYNTHESIZING LOGO CORE');
      playDiagnosticBlip(920, 0.12);
    }, [], 7.1);

    // Majestic expansion of logo scale from 0.001 to 28.0 via animating the ref

// --------------------------------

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
    if (nebPlane1 && nebPlane1.material) {

// --------------------------------
