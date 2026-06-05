import React, { useEffect, useRef, useState } from 'react';
import { useAppState } from '../contexts/AppStateContext';
import { useAudio } from '../hooks/useAudio';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, Gauge, Radio, Shield, Zap, Target, Sliders, ChevronRight, Eye, EyeOff, RefreshCw, Terminal, Sun, SlidersHorizontal, Power, AlertTriangle, Cpu, Navigation
} from 'lucide-react';

// Cyberpunk-themed decorative elements to match the reference image
const HazardStripes: React.FC<{ className?: string; color?: string }> = ({ className = "h-1 opacity-30", color = "bg-amber-500" }) => (
  <div className={`flex gap-[3px] overflow-hidden ${className}`}>
    {[...Array(20)].map((_, i) => (
      <div key={i} className={`w-1 h-full skew-x-30 shrink-0 ${color}`} />
    ))}
  </div>
);

const TechBarcode: React.FC<{ color?: string }> = ({ color = "bg-white" }) => (
  <div className="flex items-end gap-[1.5px] h-3.5 opacity-60">
    <div className={`w-[1px] h-full ${color}`} />
    <div className={`w-[2px] h-full ${color}`} />
    <div className={`w-[1px] h-[60%] ${color}`} />
    <div className={`w-[1px] h-[40%] ${color}`} />
    <div className={`w-[3px] h-full ${color}`} />
    <div className={`w-[1px] h-[80%] ${color}`} />
    <div className={`w-[2px] h-[55%] ${color}`} />
    <div className={`w-[1px] h-full ${color}`} />
    <div className={`w-[2px] h-[30%] ${color}`} />
  </div>
);

const CornerBracket: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br'; color: string }> = ({ position, color }) => {
  const classMap = {
    tl: 'top-3 left-3 border-t-[2px] border-l-[2px] rounded-tl-md',
    tr: 'top-3 right-3 border-t-[2px] border-r-[2px] rounded-tr-md',
    bl: 'bottom-3 left-3 border-b-[2px] border-l-[2px] rounded-bl-md',
    br: 'bottom-3 right-3 border-b-[2px] border-r-[2px] rounded-br-md',
  };
  return (
    <div 
      className={`absolute w-3.5 h-3.5 pointer-events-none opacity-50 z-20 ${classMap[position]}`}
      style={{ borderColor: color }}
    />
  );
};

export const CockpitHUD: React.FC = () => {
  const {
    pilotConfig,
    telemetry,
    opticMode,
    filterEffect,
    telemetryLogs,
    setOpticMode,
    setFilterEffect,
    updateTelemetry,
    triggerScreenShake,
    setPhase,
    addTelemetryLog,
    spotlightActive,
    spotlightIntensity,
    spotlightColor,
    spotlightAngle,
    setSpotlightActive,
    setSpotlightIntensity,
    setSpotlightColor,
    setSpotlightAngle,
    hudVisible,
    setHudVisible,
  } = useAppState();

  const { playDiagnosticBlip, playWarpWhoosh, playPassagePulse } = useAudio();

  const radarCanvasRef = useRef<HTMLCanvasElement>(null);
  
  // Local state for interactive flight correction and core dynamics
  const [alignmentScore, setAlignmentScore] = useState(95);
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);
  const [isWarpingActive, setIsWarpingActive] = useState(false);
  const [coreTemp, setCoreTemp] = useState(240); // safety core temperature in degrees celsius
  const [isVentingActive, setIsVentingActive] = useState(false);

  // Procedural White Noise Vapor Ventilation Synthesis
  const playCoolantHiss = () => {
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtxClass();
      
      const bufferSize = ctx.sampleRate * 1.5; // 1.5 seconds hiss
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(3200, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(750, ctx.currentTime + 1.2);
      filter.Q.value = 4.0;
      
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.4);
      
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      
      noise.start();
    } catch (e) {
      console.warn('Procedural vapor hiss failed:', e);
    }
  };

  const handleVentingCoolant = () => {
    if (isVentingActive || coreTemp <= 220) return;
    setIsVentingActive(true);
    playCoolantHiss();
    addTelemetryLog('REACTOR_SAFETY: DEPLOYING HIGH PRESSURE CRYOGENIC VENT VALVE');
    
    let temp = coreTemp;
    const ventInterval = setInterval(() => {
      temp = Math.max(220, temp - Math.floor(Math.random() * 25) - 20);
      setCoreTemp(temp);
      if (temp <= 220) {
        clearInterval(ventInterval);
        setIsVentingActive(false);
        addTelemetryLog('REACTOR_COILS: COOLING CYCLE SUCCESS. CORE IDLE AT 220°C.');
      }
    }, 110);
  };

  const handleManualThrust = (dirX: number, dirY: number) => {
    playDiagnosticBlip(350, 0.08);
    const event = new CustomEvent('ship-thrust-override', {
      detail: { dirX, dirY },
    });
    window.dispatchEvent(event);
    addTelemetryLog(`MANUAL_STEER: IMPULSE INJECTED {x: ${dirX}, y: ${dirY}}`);
  };

  // Dedicated dynamic 2D canvas radar drawing sweep loop
  useEffect(() => {
    if (!radarCanvasRef.current) return;
    const canvas = radarCanvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId: number;
    let angle = 0;

    const scaleX = canvas.width / 100;
    const scaleY = canvas.height / 100;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    // Static layout list of mock target portal gates in relative radial distances
    const blips = [
      { gateNum: 1, angle: 45, dist: 28, active: telemetry.currentGate === 1 },
      { gateNum: 2, angle: 120, dist: 38, active: telemetry.currentGate === 2 },
      { gateNum: 3, angle: 220, dist: 18, active: telemetry.currentGate === 3 },
      { gateNum: 4, angle: 310, dist: 42, active: telemetry.currentGate === 4 },
      { gateNum: 5, angle: 85, dist: 24, active: telemetry.currentGate === 5 },
    ];

    const drawRadar = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Radar Concentric grid boundaries
      ctx.strokeStyle = `${pilotConfig.hudColor}22`;
      ctx.lineWidth = 0.5;

      // Outer border circle ring
      ctx.beginPath();
      ctx.arc(cx, cy, cx - 1, 0, Math.PI * 2);
      ctx.stroke();

      // Inner boundary circle rings
      ctx.beginPath();
      ctx.arc(cx, cy, cx * 0.65, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, cx * 0.35, 0, Math.PI * 2);
      ctx.stroke();

      // Axis crosshairs lines
      ctx.beginPath();
      ctx.moveTo(cx - (cx - 1), cy);
      ctx.lineTo(cx + (cx - 1), cy);
      ctx.moveTo(cx, cy - (cx - 1));
      ctx.lineTo(cx, cy + (cx - 1));
      ctx.stroke();

      // Radar focal targets markers
      blips.forEach((blip) => {
        const radAngle = (blip.angle * Math.PI) / 180;
        const bx = cx + Math.cos(radAngle) * blip.dist * scaleX * 0.9;
        const by = cy + Math.sin(radAngle) * blip.dist * scaleY * 0.9;

        if (blip.active) {
          // Pulse current target gate blip
          const scale = (1.8 + Math.sin(performance.now() * 0.015) * 0.6) * scaleX;
          ctx.fillStyle = pilotConfig.hudColor;
          ctx.beginPath();
          ctx.arc(bx, by, scale, 0, Math.PI * 2);
          ctx.fill();

          // target blinking perimeter
          ctx.strokeStyle = pilotConfig.hudColor;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.arc(bx, by, scale + 2.5 * scaleX, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = `${pilotConfig.hudColor}44`; // upcoming dim
          ctx.beginPath();
          ctx.arc(bx, by, 1.4 * scaleX, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Rotating radar beam sweep line
      const rad = (angle * Math.PI) / 180;
      const targetX = cx + Math.cos(rad) * (cx - 1);
      const targetY = cy + Math.sin(rad) * (cx - 1);

      const gradient = ctx.createRadialGradient(cx, cy, 3, cx, cy, cx - 1);
      gradient.addColorStop(0, `${pilotConfig.hudColor}03`);
      gradient.addColorStop(1, `${pilotConfig.hudColor}14`);
      ctx.fillStyle = gradient;
      
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, cx - 1, rad - 0.22, rad);
      ctx.lineTo(cx, cy);
      ctx.fill();

      // Leading beam line
      ctx.strokeStyle = `${pilotConfig.hudColor}aa`;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(targetX, targetY);
      ctx.stroke();

      // Update angle
      angle = (angle + 3.5) % 360;
      frameId = requestAnimationFrame(drawRadar);
    };

    drawRadar();

    return () => cancelAnimationFrame(frameId);
  }, [pilotConfig.hudColor, telemetry.currentGate]);

  // Steering alignment mechanics
  const handleSteerAlignment = () => {
    playDiagnosticBlip(720, 0.06);
    const scoreDiff = (Math.random() - 0.5) * 5;
    const finalScore = Math.max(90, Math.min(100, Math.floor(alignmentScore + scoreDiff)));
    setAlignmentScore(finalScore);

    const checkLines = [
      'QUANTUM GRID ALIGNMENT: AUTOCORRECT ENGAGED',
      `COEF_CALIBRATE: VECTOR REBALANCED TO ${finalScore}% PRECISION`,
      'NOISE CALIBRATION CORRECTION LEVEL 100%'
    ];
    addTelemetryLog(checkLines[Math.floor(Math.random() * checkLines.length)]);
  };

  // Warp Drive Inject mechanics (progress navigation)
  const handleThrottleBoost = () => {
    if (isWarpingActive) return;

    setIsWarpingActive(true);
    playWarpWhoosh();
    triggerScreenShake(0); // Screen shaking disabled per explicit direction "Don't shake screen"

    addTelemetryLog('BOOST STATS: INJECTING WARP ENERGY TO CHRONOS VECTOR');
    
    let currentProg = telemetry.gateProgress;
    const intervalTicks = setInterval(() => {
      currentProg += Math.floor(Math.random() * 8) + 6;
      setCoreTemp((prev) => Math.min(480, prev + Math.floor(Math.random() * 15) + 12));

      if (currentProg >= 100) {
        currentProg = 100;
        clearInterval(intervalTicks);
        setIsWarpingActive(false);
        updateTelemetry({ gateProgress: 100 });
        playDiagnosticBlip(1050, 0.15);
        addTelemetryLog(`HUD DEVIATION_ACHIEVED: PORTAL GATE ${telemetry.currentGate} COMPILATION RECOGNIZED`);
      } else {
        updateTelemetry({ 
          gateProgress: currentProg,
          velocity: Math.floor(telemetry.velocity + Math.random() * 300 + 150)
        });
      }
    }, 120);
  };

  // Passage check when gate progress has arrived at 100%
  const handlePassgatePortal = () => {
    if (telemetry.gateProgress < 100) return;

    playPassagePulse();
    triggerScreenShake(0); // Screen shaking disabled per explicit direction "Don't shake screen"

    const nextGateNum = telemetry.currentGate + 1;
    
    if (nextGateNum > 5) {
      addTelemetryLog('CHRONOS TRANSIT RUN 100% COMPLETE. SHIFTING PHASE TO DESTINATION CORE.');
      setTimeout(() => {
        setPhase('DESTINATION');
      }, 800);
    } else {
      updateTelemetry({
        currentGate: nextGateNum,
        gateProgress: 0,
        velocity: Math.floor(telemetry.velocity - 200),
      });
      addTelemetryLog(`SYSTEM DISPATCH: GATE ${telemetry.currentGate} SECURE_ENTER SUCCESS. INITIALIZING GATE ${nextGateNum}.`);
    }
  };

  // Spotlight Optical Source Types list
  const spotlightTypes = [
    { name: 'Halogen', value: '#ffd166', code: 'HAL', style: 'Warm Amber 3200K' },
    { name: 'LED', value: '#ffffff', code: 'LED', style: 'Crisp White 6500K' },
    { name: 'Xenon', value: '#00f2ff', code: 'XEN', style: 'Gas Discharge 8000K' },
    { name: 'Plasma', value: '#d946ef', code: 'PLS', style: 'Ionized Laser core' },
    { name: 'Infrared', value: '#ff3333', code: 'IR', style: 'Thermal Band 900nm_IR' },
  ];

  const hudColor = pilotConfig.hudColor;

  return (
    <div id="active-cockpit-hud" className="absolute inset-0 w-full h-full font-mono pointer-events-none text-xs select-none z-10 overflow-hidden">
      
      {/* MINIMALIST CORNER HUD RESTORE TRIGGER (ONLY visible when HUD is hidden, conforms strictly to 4-corner placement) */}
      {!hudVisible && (
        <button
          onClick={() => {
            playDiagnosticBlip(680, 0.08);
            setHudVisible(true);
          }}
          className="absolute top-10 left-10 w-11 h-11 rounded-full border bg-[#020306]/92 p-2 pointer-events-auto flex items-center justify-center cursor-pointer shadow-[0_8px_32px_rgba(0,0,0,0.95)] z-50 transition-all active:scale-95 hover:bg-neutral-900 border-dashed"
          style={{
            borderColor: `${hudColor}aa`,
            boxShadow: `0 0 12px ${hudColor}22`,
            color: hudColor,
          }}
          title="Restore HUD Display"
        >
          <Eye className="w-4 h-4 animate-pulse" />
        </button>
      )}

      {/* RENDER NEW MINI INTEGRATED WINDSHIELD DISPLAYS & HELM/LIGHT DECK */}
      <AnimatePresence>
        {hudVisible && (
          <>
            {/* ====== 1. TOP-LEFT CORNER: NAV TELEMETRY & GATE PROGRESS ====== */}
            <motion.div
              key="hud-top-left"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="absolute top-10 left-10 w-[240px] md:w-[260px] bg-[#020306]/92 border rounded-[16px] p-2.5 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.95)] z-20 flex flex-col gap-2 font-mono"
              style={{ 
                borderColor: `${hudColor}40`,
                boxShadow: `0 8px 32px rgba(0,0,0,0.95), 0 0 10px ${hudColor}10`
              }}
            >
              <CornerBracket position="tl" color={hudColor} />
              <CornerBracket position="tr" color={hudColor} />
              <CornerBracket position="bl" color={hudColor} />
              <CornerBracket position="br" color={hudColor} />
              
              <div className="flex items-center justify-between border-b pb-1 text-[7.5px] leading-none" style={{ borderColor: `${hudColor}20` }}>
                <span className="font-extrabold tracking-widest flex items-center gap-1" style={{ color: hudColor }}>
                  <Navigation className="w-2.5 h-2.5 animate-pulse" />
                  PILOT NAV-TRACKER
                </span>
                
                {/* Integrated HUD hide trigger to avoid central screen clutter */}
                <button
                  onClick={() => {
                    playDiagnosticBlip(680, 0.08);
                    setHudVisible(false);
                  }}
                  style={{
                    borderColor: `${hudColor}44`,
                    color: hudColor,
                  }}
                  className="px-1.5 py-0.5 rounded border bg-black/60 font-black text-[5.8px] scale-95 tracking-widest hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/40 cursor-pointer transition-all active:scale-90"
                >
                  HIDE HUD
                </button>
              </div>

              {/* Speed & Alt widgets */}
              <div className="grid grid-cols-2 gap-2 mt-0.5">
                <div className="bg-zinc-950/80 p-1.5 rounded-lg border border-zinc-900/40 flex flex-col justify-center">
                  <span className="text-[5.5px] text-zinc-500 font-bold uppercase">VELOCITY</span>
                  <span className="text-[10px] font-black text-white" style={{ textShadow: `0 0 4px ${hudColor}33`, color: hudColor }}>
                    {telemetry.velocity} <span className="text-[6.5px] font-medium text-zinc-550">km/h</span>
                  </span>
                </div>
                <div className="bg-zinc-950/80 p-1.5 rounded-lg border border-zinc-900/40 flex flex-col justify-center">
                  <span className="text-[5.5px] text-zinc-500 font-bold uppercase">ALTITUDE</span>
                  <span className="text-[10px] font-black text-zinc-350">
                    {telemetry.altitude} <span className="text-[6.5px] font-medium text-zinc-550">m</span>
                  </span>
                </div>
              </div>

              {/* Gate Transit Progress */}
              <div className="bg-zinc-950/80 p-2 rounded-lg border border-zinc-900/40 flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-[7px] leading-none">
                  <span className="text-zinc-500 font-extrabold uppercase">PORTAL TRANSIT GATE {telemetry.currentGate}/5</span>
                  <span className="font-bold" style={{ color: hudColor }}>{telemetry.gateProgress}%</span>
                </div>
                <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden relative">
                  <div 
                    className="h-full transition-all duration-300 rounded-full"
                    style={{ width: `${telemetry.gateProgress}%`, backgroundColor: hudColor, boxShadow: `0 0 6px ${hudColor}44` }}
                  />
                </div>
              </div>

              {/* Nested Sweep Radar Sensor */}
              <div className="flex items-center gap-2.5 mt-1 pt-1.5 border-t border-zinc-900/60 font-mono">
                <div className="relative w-11 h-11 rounded-full border border-zinc-900/40 bg-zinc-950 p-[1px] flex items-center justify-center shrink-0">
                  <span className="absolute top-[1.5px] text-[4.5px] uppercase font-bold text-zinc-550 scale-90 leading-none">RADAR</span>
                  <canvas 
                    ref={radarCanvasRef} 
                    width={40} 
                    height={40} 
                    className="w-[40px] h-[40px] rounded-full block"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-center text-[7px] leading-tight h-full justify-around font-mono">
                  <span className="text-zinc-500 font-extrabold uppercase text-[5.8px]">INTEG SWEEP SENSOR</span>
                  <span className="text-zinc-405">CHRONOS GATE SPATIAL TELEMETRY DISTANCE</span>
                </div>
              </div>
            </motion.div>

            {/* ====== 2. TOP-RIGHT CORNER: SPECTRAL OPTICS & REACTOR MONITOR ====== */}
            <motion.div
              key="hud-top-right"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="absolute top-10 right-10 w-[240px] md:w-[260px] bg-[#020306]/92 border rounded-[16px] p-2.5 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.95)] z-20 flex flex-col gap-1.5 font-mono"
              style={{ 
                borderColor: `${hudColor}40`,
                boxShadow: `0 8px 32px rgba(0,0,0,0.95), 0 0 10px ${hudColor}10`
              }}
            >
              <CornerBracket position="tl" color={hudColor} />
              <CornerBracket position="tr" color={hudColor} />
              <CornerBracket position="bl" color={hudColor} />
              <CornerBracket position="br" color={hudColor} />

              <div className="flex items-center justify-between border-b pb-1 text-[7.5px] leading-none" style={{ borderColor: `${hudColor}20` }}>
                <span className="font-extrabold tracking-widest flex items-center gap-1" style={{ color: hudColor }}>
                  <Cpu className="w-2.5 h-2.5" />
                  REACTOR CRYO & OPTICS
                </span>
                <span className="text-zinc-500 font-bold text-[7px]">MONITOR_R1</span>
              </div>

              {/* Reactor temperature */}
              <div className="flex gap-2 items-center bg-zinc-950/70 p-1.5 rounded-[12px] border border-zinc-900/50 justify-between">
                <div className="flex flex-col justify-center font-mono">
                  <span className="text-[5.5px] uppercase text-zinc-500 leading-none font-black font-mono">REACTOR TEMP</span>
                  <span className={`text-[8.5px] mt-0.5 font-bold ${coreTemp > 380 ? 'text-red-500 animate-pulse' : 'text-zinc-350'}`}>
                    {coreTemp}°C
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleVentingCoolant}
                  disabled={isVentingActive || coreTemp <= 220}
                  className={`px-2 py-1 rounded-md text-[6.5px] font-black uppercase border transition-all ${
                    isVentingActive 
                      ? 'text-zinc-650 bg-zinc-950/50 cursor-default border-zinc-900'
                      : 'bg-zinc-900/60 text-zinc-300 hover:text-white cursor-pointer hover:bg-zinc-805 border-zinc-700'
                  }`}
                >
                  {isVentingActive ? 'VENTING' : 'VENT CRYO'}
                </button>
              </div>

              {/* Optics Spectrums Selection row */}
              <div className="flex flex-col gap-0.5 text-[6.5px] border-t border-zinc-900 pb-0.5 pt-1">
                <span className="text-zinc-550 font-black tracking-wider uppercase text-[5.5px]">SPECTRUM OPTIC MODEM</span>
                <div className="grid grid-cols-4 gap-0.5 mt-0.5">
                  {[
                    { key: 'STD_OPTIC', label: 'STD' },
                    { key: 'BIO_THERM', label: 'BIOT' },
                    { key: 'ECHO_PULSE', label: 'ECHO' },
                    { key: 'VOID_DRIVE', label: 'VOID' },
                  ].map((opt) => {
                    const active = opticMode === opt.key;
                    return (
                      <button
                        key={opt.key}
                        onClick={() => {
                          playDiagnosticBlip(600, 0.05);
                          setOpticMode(opt.key as any);
                        }}
                        style={{ 
                          borderColor: active ? hudColor : '#1f2937', 
                          boxShadow: active ? `0 0 4px ${hudColor}33` : 'none',
                          color: active ? '#ffffff' : '#9ca3af'
                        }}
                        className={`py-0.5 rounded-md border cursor-pointer transition-all duration-150 text-center uppercase text-[6px] ${
                          active 
                            ? 'bg-zinc-900/90 font-black' 
                            : 'hover:text-white hover:bg-neutral-950 bg-zinc-950/25'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Atmosphere Recon filters */}
              <div className="flex flex-col gap-0.5 text-[6.5px] border-t border-zinc-900 pt-1">
                <div className="flex gap-0.5 justify-between bg-black/50 p-0.5 rounded-full border border-zinc-900/50 font-mono">
                  {(['NONE', 'LATTICE', 'VOID', 'GHOST', 'MIST'] as const).map((filt) => {
                    const active = filterEffect === filt;
                    return (
                      <button
                        key={filt}
                        onClick={() => {
                          playDiagnosticBlip(550, 0.04);
                          setFilterEffect(filt);
                        }}
                        style={{ 
                          color: active ? hudColor : '#52525b',
                        }}
                        className={`flex-1 py-0.5 text-[5.5px] font-black rounded-full transition-all duration-150 cursor-pointer text-center ${
                          active
                            ? 'bg-zinc-900 text-white font-extrabold'
                            : 'hover:text-zinc-200'
                        }`}
                      >
                        {filt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* ====== 3. BOTTOM-LEFT CORNER: HELM SHIP DRIVING CONTROLS ====== */}
            <motion.div
              key="hud-bottom-left"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="absolute bottom-10 left-10 w-[240px] md:w-[260px] bg-[#020306]/92 border rounded-[16px] p-2.5 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.95)] z-20 flex flex-col gap-1.5 font-mono"
              style={{ 
                borderColor: `${hudColor}40`,
                boxShadow: `0 8px 32px rgba(0,0,0,0.95), 0 0 10px ${hudColor}10`
              }}
            >
              <CornerBracket position="tl" color={hudColor} />
              <CornerBracket position="tr" color={hudColor} />
              <CornerBracket position="bl" color={hudColor} />
              <CornerBracket position="br" color={hudColor} />

              <div className="flex items-center justify-between border-b pb-1 text-[7.5px] leading-none" style={{ borderColor: `${hudColor}20` }}>
                <span className="font-extrabold tracking-widest flex items-center gap-1" style={{ color: hudColor }}>
                  <SlidersHorizontal className="w-2.5 h-2.5 text-zinc-400" />
                  HELM FLIGHT CONTROLS
                </span>
                <span className="font-bold text-[6px] text-zinc-500 uppercase">HELM</span>
              </div>

              <div className="flex flex-col items-center justify-center gap-1 relative my-1">
                {/* Up pitch button */}
                <button
                  onClick={() => handleManualThrust(0, 1.2)}
                  className="w-5 h-5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 hover:border-zinc-700 rounded-md flex items-center justify-center cursor-pointer transition-all active:scale-95 text-[7px] text-zinc-400 hover:text-white"
                  title="Pitch Up"
                >
                  ▲
                </button>
                {/* Lateral cluster */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleManualThrust(-1.2, 0)}
                    className="w-5 h-5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 hover:border-zinc-700 rounded-md flex items-center justify-center cursor-pointer transition-all active:scale-95 text-[7px] text-zinc-400 hover:text-white"
                    title="Yaw Left"
                  >
                    ◀
                  </button>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <button
                    onClick={() => handleManualThrust(1.2, 0)}
                    className="w-5 h-5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 hover:border-zinc-700 rounded-md flex items-center justify-center cursor-pointer transition-all active:scale-95 text-[7px] text-zinc-400 hover:text-white"
                    title="Yaw Right"
                  >
                    ▶
                  </button>
                </div>
                {/* Down pitch button */}
                <button
                  onClick={() => handleManualThrust(0, -1.2)}
                  className="w-5 h-5 bg-zinc-900 hover:bg-zinc-805 border border-zinc-850 hover:border-zinc-700 rounded-md flex items-center justify-center cursor-pointer transition-all active:scale-95 text-[7px] text-zinc-400 hover:text-white"
                  title="Pitch Down"
                >
                  ▼
                </button>
              </div>

              {/* Action and steering alignments triggers */}
              <div className="flex gap-1 border-t border-zinc-900 pt-1.5">
                <button
                  onClick={handleSteerAlignment}
                  className="flex-1 py-1 px-0.5 bg-zinc-900 border border-zinc-855 hover:border-zinc-700 text-[6px] font-bold text-center text-zinc-400 hover:text-white rounded-md cursor-pointer uppercase transition-all"
                >
                  ALIGN [{alignmentScore}%]
                </button>

                {telemetry.gateProgress === 100 ? (
                  <button
                    onClick={handlePassgatePortal}
                    style={{ backgroundColor: hudColor, boxShadow: `0 0 6px ${hudColor}55` }}
                    className="flex-1 py-1 px-0.5 text-black font-extrabold text-center text-[6px] rounded-md cursor-pointer uppercase transition-all animate-pulse"
                  >
                    JUMP
                  </button>
                ) : (
                  <button
                    onClick={handleThrottleBoost}
                    disabled={isWarpingActive}
                    className={`flex-1 py-1 px-0.5 text-[6px] font-bold text-center rounded-md cursor-pointer uppercase transition-all ${
                      isWarpingActive
                        ? 'bg-zinc-950 text-zinc-650 cursor-default'
                        : 'bg-zinc-100 text-black hover:bg-white'
                    }`}
                  >
                    WARP
                  </button>
                )}
              </div>
            </motion.div>

            {/* ====== 4. BOTTOM-RIGHT CORNER: SPOTLIGHT BEAM CONTROL SYSTEM ====== */}
            <motion.div
              key="hud-bottom-right"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="absolute bottom-10 right-10 w-[240px] md:w-[260px] bg-[#020306]/92 border rounded-[16px] p-2.5 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.95)] z-20 flex flex-col gap-1.5 font-mono"
              style={{ 
                borderColor: `${hudColor}40`,
                boxShadow: `0 8px 32px rgba(0,0,0,0.95), 0 0 10px ${hudColor}10`
              }}
            >
              <CornerBracket position="tl" color={hudColor} />
              <CornerBracket position="tr" color={hudColor} />
              <CornerBracket position="bl" color={hudColor} />
              <CornerBracket position="br" color={hudColor} />

              <div className="flex justify-between items-center text-[7.5px] leading-none border-b pb-1" style={{ borderColor: `${hudColor}20` }}>
                <span className="uppercase text-[6.5px] font-black text-zinc-500">SPOTLIGHT CONTROLS</span>
                <span className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${spotlightActive ? 'bg-amber-400 shadow-[0_0_6px_#f59e0b]' : 'bg-zinc-800'}`} />
              </div>

              <div className="flex gap-1 items-center mt-0.5">
                <button
                  onClick={() => {
                    playDiagnosticBlip(480, 0.08);
                    setSpotlightActive(!spotlightActive);
                  }}
                  style={{
                    borderColor: spotlightActive ? '#f59e0b' : '#3f3f46',
                    color: spotlightActive ? '#ffffff' : '#71717a',
                    backgroundColor: spotlightActive ? 'rgba(245,158,11,0.1)' : 'transparent',
                    boxShadow: spotlightActive ? '0 0 6px rgba(245,158,11,0.1)' : 'none'
                  }}
                  className="py-1 px-1.5 rounded-md border flex items-center justify-center gap-1 font-bold text-[6.5px] cursor-pointer transition-all duration-150 shrink-0"
                >
                  <Power className="w-2 h-2" />
                  <span>{spotlightActive ? 'ON' : 'OFF'}</span>
                </button>

                {/* Light Source type selection row */}
                <div className="flex-1 flex gap-1 bg-black/60 p-0.5 rounded-md border border-zinc-900/80">
                  {spotlightTypes.map((type) => {
                    const isSelected = spotlightColor === type.value;
                    return (
                      <button
                        key={type.name}
                        disabled={!spotlightActive}
                        onClick={() => {
                          playDiagnosticBlip(400, 0.05);
                          setSpotlightColor(type.value);
                        }}
                        style={{
                          borderColor: isSelected && spotlightActive ? type.value : 'transparent',
                          color: isSelected && spotlightActive ? type.value : spotlightActive ? '#9ca3af' : '#3f3f46',
                          backgroundColor: isSelected && spotlightActive ? 'rgba(255,255,255,0.03)' : 'transparent',
                          boxShadow: isSelected && spotlightActive ? `0 0 6px ${type.value}33` : 'none'
                        }}
                        className="flex-1 text-[6.5px] h-4.5 flex items-center justify-center border rounded font-black tracking-tight transition-all hover:scale-105 disabled:opacity-20 cursor-pointer disabled:cursor-default"
                        title={`${type.name} - ${type.style}`}
                      >
                        {type.code}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Optical Type Tagline Indicator */}
              <div className="text-[5.5px] text-zinc-500 font-extrabold uppercase hover:text-zinc-450 tracking-wider flex items-center justify-between mt-[-2px] leading-none px-0.5">
                <span>BEAM LIGHT TECH SPEC:</span>
                <span className="text-white">
                  {spotlightTypes.find(t => t.value === spotlightColor)?.style.toUpperCase() || 'OFF'}
                </span>
              </div>

              {/* Intensity / aspect controls */}
              <div className="flex flex-col gap-1 text-[6.5px] bg-black/40 p-1.5 rounded-lg border border-zinc-900/60 font-mono mt-1 pt-1">
                <div className="flex flex-col font-mono">
                  <div className="flex justify-between items-center text-[5.5px]">
                    <span className="uppercase font-black text-zinc-550">BEAM INTENSITY</span>
                    <span className="text-white font-bold">{spotlightIntensity.toFixed(0)} kW</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="12.0"
                    step="0.5"
                    disabled={!spotlightActive}
                    value={spotlightIntensity}
                    onChange={(e) => setSpotlightIntensity(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 bg-zinc-900 outline-none h-0.5 rounded-full cursor-pointer disabled:opacity-20 mt-0.5"
                  />
                </div>

                <div className="flex flex-col border-t border-zinc-900 pt-1 mt-1 font-mono">
                  <div className="flex justify-between items-center text-[5.5px]">
                    <span className="uppercase font-black text-zinc-550">BEAM ASPECT</span>
                    <span className="text-white font-bold">
                      {spotlightAngle < 0.25 ? 'NARROW' : spotlightAngle < 0.55 ? 'WIDE' : 'FLOOD'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.15"
                    max="0.85"
                    step="0.05"
                    disabled={!spotlightActive}
                    value={spotlightAngle}
                    onChange={(e) => setSpotlightAngle(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 bg-zinc-900 outline-none h-0.5 rounded-full cursor-pointer disabled:opacity-20 mt-0.5"
                  />
                </div>
              </div>
            </motion.div>


          </>
        )}
      </AnimatePresence>

    </div>
  );
};
