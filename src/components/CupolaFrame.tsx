import React from 'react';
import { useAppState } from '../contexts/AppStateContext';

export const CupolaFrame: React.FC = () => {
  const { pilotConfig } = useAppState();
  const hudColor = pilotConfig.hudColor;

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-5 overflow-hidden">
      {/* 
        Hyper-realistic Industrial Cupola Windshield Frame & Structural Canopy
        Engineered to replicate AAA-game quality (Unreal Engine 5, Octane Render, 3ds Max/Vray workflows)
        Maximizes external deep-space visuals by expanding the main viewport aperture (Radius 260).
      */}
      <svg
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-95 select-none"
      >
        <defs>
          {/* Heavy metal linear gradients with dual-tone plating highlights */}
          <linearGradient id="metal-dark-plate" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#12151c" />
            <stop offset="35%" stopColor="#080a0e" />
            <stop offset="70%" stopColor="#050608" />
            <stop offset="100%" stopColor="#020304" />
          </linearGradient>

          <linearGradient id="metal-medium-plate" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2c3240" />
            <stop offset="20%" stopColor="#1e222d" />
            <stop offset="60%" stopColor="#12151c" />
            <stop offset="100%" stopColor="#090b0e" />
          </linearGradient>

          <linearGradient id="metal-bevel-highlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#454f66" />
            <stop offset="50%" stopColor="#677699" />
            <stop offset="100%" stopColor="#31394a" />
          </linearGradient>

          <linearGradient id="carbon-texture" x1="0%" y1="0%" x2="10" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#06080b" />
            <stop offset="50%" stopColor="#11151c" />
            <stop offset="100%" stopColor="#06080b" />
          </linearGradient>

          <radialGradient id="canopy-vignette" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0,0,0,0)" />
            <stop offset="65%" stopColor="rgba(2,4,6,0)" />
            <stop offset="85%" stopColor="rgba(2,4,6,0.25)" />
            <stop offset="100%" stopColor="rgba(1,2,3,0.75)" />
          </radialGradient>

          {/* Glowing laser telemetry neon filters */}
          <filter id="laser-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Hyper-realistic Glass Specular Lens Reflection Map */}
          <radialGradient id="glass-specular-lens" cx="45%" cy="35%" r="55%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.018)" />
            <stop offset="50%" stopColor="rgba(0,242,255,0.001)" />
            <stop offset="82%" stopColor="rgba(0,242,255,0.01)" />
            <stop offset="94%" stopColor="rgba(255,255,255,0.02)" />
            <stop offset="100%" stopColor="rgba(0,242,255,0.05)" />
          </radialGradient>

          {/* Carbon Fiber micro repeating pattern to give unreal engine micro-detail texture */}
          <pattern id="pattern-carbon" width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill="#080a0e" />
            <polygon points="0,0 3,0 0,3" fill="#141822" />
            <polygon points="3,3 6,3 3,6" fill="#141822" />
            <polygon points="3,3 6,3 6,0" fill="#0f121a" />
            <polygon points="0,3 3,3 0,6" fill="#0f121a" />
          </pattern>
        </defs>

        {/* 1. AMBIENT COCKPIT SHADOWS VIGNETTE */}
        <rect width="1000" height="600" fill="url(#canopy-vignette)" />

        {/* 
          2. SOLID MASSIVE SHIP MATTE/STEEL OUTER BULKHEADS
          Widescreen layout with a giant central viewing aperture (Radius 260) to see all stars & asteroids.
        */}
        <path
          d="
            M -20,-20 L 1020,-20 L 1020,620 L -20,620 Z
            
            /* Enhanced Giant Center Circular Viewport Rim */
            M 500,280 m -260,0 a 260,260 0 1,0 520,0 a 260,260 0 1,0 -520,0 Z
            
            /* Top panoramic sky slot window */
            M 420,8 L 580,8 L 572,16 L 428,16 Z
            
            /* Bottom sub-canopy window panel */
            M 420,592 L 580,592 L 572,584 L 428,584 Z
            
            /* Left side structural glass panel */
            M 40,80 L 190,140 L 160,460 L 40,520 Z

            /* Right side structural glass panel */
            M 960,80 L 810,140 L 840,460 L 960,520 Z
          "
          fill="url(#metal-dark-plate)"
          fillRule="evenodd"
          stroke="#030406"
          strokeWidth="3.5"
        />

        {/* CARBON FIBER PLATES ACCENTS (Unreal Engine material shader visual details) */}
        <path
          d="
            M -20,-20 L 1020,-20 L 1020,620 L -20,620 Z
            M 500,280 m -269,0 a 269,269 0 1,0 538,0 a 269,269 0 1,0 -538,0 Z
            M 410,5 L 590,5 L 580,18 L 420,18 Z
            M 410,595 L 590,595 L 580,582 L 420,582 Z
            M 30,70 L 200,130 L 168,470 L 30,530 Z
            M 970,70 L 800,130 L 832,470 L 970,530 Z
          "
          fill="url(#pattern-carbon)"
          fillRule="evenodd"
          opacity="0.45"
        />

        {/* 3. MULTI-LAYERED EXTRA TRANSLUCENT GLASS OVERLAYS */}
        <circle cx="500" cy="280" r="260" fill="url(#glass-specular-lens)" />
        <polygon points="420,8 580,8 572,16 428,16" fill="url(#glass-specular-lens)" />
        <polygon points="420,592 580,592 572,584 428,584" fill="url(#glass-specular-lens)" />
        <polygon points="40,80 190,140 160,460 40,520" fill="url(#glass-specular-lens)" />
        <polygon points="960,80 810,140 840,460 960,520" fill="url(#glass-specular-lens)" />

        {/* 
          4. INTENSE NEON THERMAL COUPLER CHANNELS (HUD SYNCHRONIZED)
        */}
        <g stroke={hudColor} fill="none" filter="url(#laser-glow)">
          {/* Main central ring neon strip */}
          <circle cx="500" cy="280" r="261" strokeWidth="1.2" strokeOpacity="0.4" />
          <circle cx="500" cy="280" r="267" strokeWidth="0.8" strokeOpacity="0.15" />

          {/* Strut neon micro-pipes */}
          <g strokeWidth="0.8" strokeOpacity="0.25">
            <line x1="190" y1="140" x2="160" y2="460" />
            <line x1="810" y1="140" x2="840" y2="460" />
          </g>
        </g>

        {/* 
          5. PHOTOREALISTIC INDUSTRIAL STRUTS, BEAMS, & CHAMFERS (ZBrush style mechanicals)
        */}
        {/* Expanded circular structure outer casing */}
        <circle
          cx="500"
          cy="280"
          r="269"
          fill="none"
          stroke="url(#metal-medium-plate)"
          strokeWidth="10"
        />
        {/* Inner black sealant groove */}
        <circle
          cx="500"
          cy="280"
          r="259"
          fill="none"
          stroke="#050608"
          strokeWidth="3.5"
        />
        {/* Specular highlights edge on circular bezel */}
        <circle
          cx="500"
          cy="280"
          r="263.5"
          fill="none"
          stroke="#4b556b"
          strokeWidth="0.8"
          strokeOpacity="0.65"
        />

        {/* Heavy structural pillars (pushed outwards to avoid cutting into view) */}
        <g fill="none" stroke="url(#metal-medium-plate)" strokeWidth="14" strokeLinecap="square">
          <line x1="310" y1="90" x2="190" y2="20" />
          <line x1="690" y1="90" x2="810" y2="20" />
          <line x1="310" y1="470" x2="190" y2="580" />
          <line x1="690" y1="470" x2="810" y2="580" />
        </g>

        {/* Framing beam highlights */}
        <g fill="none" strokeWidth="1.2">
          <g stroke="#ffffff" strokeOpacity="0.12">
            <line x1="306" y1="86" x2="186" y2="16" />
            <line x1="694" y1="86" x2="814" y2="16" />
            <line x1="306" y1="474" x2="186" y2="584" />
            <line x1="694" y1="474" x2="814" y2="584" />
          </g>
          <g stroke="#020304" strokeWidth="2.0" strokeOpacity="0.85">
            <line x1="314" y1="94" x2="194" y2="24" />
            <line x1="686" y1="94" x2="806" y2="24" />
            <line x1="314" y1="466" x2="194" y2="576" />
            <line x1="686" y1="466" x2="806" y2="576" />
          </g>
        </g>

        {/* Hydraulic venting detail */}
        <g fill="#161a22" stroke="#05070a" strokeWidth="1">
          <rect x="480" y="581" width="40" height="9" rx="1" />
          <rect x="495" y="589" width="10" height="5" fill="#3a4252" />
        </g>

        {/* Mechanical fasteners and bolts around outer radius */}
        <g fill="#07090c" stroke="#3b4457" strokeWidth="0.8">
          {[10, 25, 40, 55, 70, 85, 95, 110, 125, 140, 155, 170, 190, 205, 220, 235, 250, 265, 275, 290, 305, 320, 335, 350].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            const rx = 500 + Math.cos(rad) * 278;
            const ry = 280 + Math.sin(rad) * 278;
            return (
              <g key={angle}>
                <circle cx={rx} cy={ry} r="2.8" />
                <circle cx={rx} cy={ry} r="1.0" fill="#202633" stroke="none" />
              </g>
            );
          })}
        </g>

        {/* High-tech optic safety guidelines laser etched inside glass dome */}
        <g stroke={hudColor} strokeOpacity="0.3" fill="none">
          {/* Glass framing tick lines slightly hugging the circle */}
          <path d="M 285,155 L 270,170 L 270,190" strokeWidth="1.0" filter="url(#laser-glow)" />
          <path d="M 715,155 L 730,170 L 730,190" strokeWidth="1.0" filter="url(#laser-glow)" />
          <path d="M 285,405 L 270,390 L 270,370" strokeWidth="1.0" filter="url(#laser-glow)" />
          <path d="M 715,405 L 730,390 L 730,370" strokeWidth="1.0" filter="url(#laser-glow)" />

          {/* Focal center marks */}
          <line x1="450" y1="280" x2="462" y2="280" strokeWidth="1" />
          <line x1="550" y1="280" x2="538" y2="280" strokeWidth="1" />
          <circle cx="500" cy="280" r="1.5" strokeWidth="0.5" strokeDasharray="1 1" />
        </g>

        {/* Frame spec descriptions */}
        <g fill="#4e5970" fontSize="5.0" fontFamily="monospace" fontWeight="bold" opacity="0.65">
          <text x="310" y="81" textAnchor="end">DOME APERTURE SECURE TYPE-V</text>
          <text x="690" y="81" textAnchor="start">OCTANE COMPLIANT TRANSPARENCY</text>
        </g>

        {/* Continuous specular highlights reflection sweeping the glass dome */}
        <path
          d="M 265,165 Q 500,40 735,165"
          fill="none"
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth="2"
        />
        <path
          d="M 500,280 m -260,0 a 260,260 0 0,1 420,-160"
          fill="none"
          stroke="rgba(255, 255, 255, 0.025)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
