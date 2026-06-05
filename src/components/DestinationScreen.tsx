import React, { useEffect, useState } from 'react';
import { useAppState } from '../contexts/AppStateContext';
import { useAudio } from '../hooks/useAudio';
import { motion } from 'motion/react';
import { ShieldCheck, Target, Zap, Activity, Info, LogOut, Cpu } from 'lucide-react';

export const DestinationScreen: React.FC = () => {
  const {
    phase,
    pilotConfig,
    telemetry,
    resetSim,
    setPhase,
    addTelemetryLog,
  } = useAppState();

  const { playDiagnosticBlip, playWarpWhoosh } = useAudio();

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Exit screen logs
  const [typedLogs, setTypedLogs] = useState<string[]>([]);
  const [logIndex, setLogIndex] = useState(0);

  // Stats
  const peakVelocity = Math.max(2847, telemetry.velocity);
  const finalAltitude = 15200; // standard benchmark target altitude

  // Dynamic log compilation
  const captainLogs = [
    `LOG_ID: SECURE_CAPTAIN_LOG_[${pilotConfig.callsign}]`,
    'MISSION SEQUENCE ENVELOPE: EXTRAPOLATION SUCCESS',
    `COGNITIVE DIVISION ALLOCATION: [${pilotConfig.division}]`,
    `TACTICAL RUN TARGET: ${pilotConfig.objective}`,
    'TRANSIT DEVIATION HARMONIC INDEX: 1.000 (NOMINAL)',
    `CHRONOS FUSION RESONATOR: SYNCHRONIZED AT ${pilotConfig.humFrequency}HZ`,
    `COCKPIT VECTOR ANALYSIS: PEAK SPEED JUMP ${peakVelocity} M/S`,
    `FINAL ALTITUDE METRICS: ${finalAltitude} KM ABOVE SECTOR SHELF`,
    'CORE POWER COMPILATION INTEGRITY: 100.00% MAX',
    'SAVANT_CORE SYSTEM RE-CONVERGENCE: FULL INTEGRATION COMPLETE',
    'ALL QUANTUM VECTORS SET TO STANDBY. PROTOCOLS SECURE.'
  ];

  // Typing effect helper
  useEffect(() => {
    if (phase !== 'EXIT') return;

    if (logIndex < captainLogs.length) {
      const interval = setTimeout(() => {
        setTypedLogs((prev) => [...prev, captainLogs[logIndex]]);
        setLogIndex((val) => val + 1);
        playDiagnosticBlip(750, 0.04);
      }, 500);

      return () => clearTimeout(interval);
    }
  }, [phase, logIndex, captainLogs, playDiagnosticBlip]);

  // Handle Engage Core action
  const handleEngageCore = () => {
    playWarpWhoosh();
    addTelemetryLog('WARNING: ENGAGING QUANTUM SINGULARITY CORE. HYPERWARPE CONVERGENCE...');
    setTimeout(() => {
      setPhase('EXIT');
    }, 450);
  };

  // Handle Terminate Session action (fade-out reset loop)
  const handleTerminate = () => {
    playDiagnosticBlip(380, 0.25);
    setTimeout(() => {
      resetSim();
    }, 600);
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center font-mono text-zinc-300 p-4 md:p-8 overflow-hidden bg-black/50 select-none z-15">
      
      {/* Visual terminal grids and overlays */}
      <div className="absolute inset-0 bg-radial-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.92)) pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.2)_50%)] bg-[size:100%_4px] pointer-events-none" />

      {/* =======================================
          A. PHASE: DESTINATION (PORTAL OPEN)
          ======================================= */}
      {phase === 'DESTINATION' && (
        <div 
          className={`max-w-md w-full border border-zinc-800 bg-zinc-950/95 backdrop-blur-md rounded-lg p-6 text-center shadow-2xl relative transition-all duration-700 ease-out ${
            isMounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          {/* Cyan Glow halo on destination arrival */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,242,255,0.06),transparent_60%)] pointer-events-none" />

          {/* Corner brackets */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#00f2ff] rounded-tl pointer-events-none" />
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#00f2ff] rounded-tr pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#00f2ff] rounded-bl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#00f2ff] rounded-br pointer-events-none" />

          {/* SPINNING HUD HOLO SPHERE DIAGRAM */}
          <div className="mb-6 h-28 flex items-center justify-center relative overflow-hidden">
            {/* Pulsing glow background */}
            <div className="absolute w-24 h-24 rounded-full bg-[#00f2ff]/5 animate-[ping_2s_infinite] pointer-events-none" />
            
            <svg className="w-24 h-24" viewBox="0 0 100 100">
              {/* Outer dashed spinning ring */}
              <circle 
                cx="50" cy="50" r="44" 
                stroke="#00f2ff" strokeWidth="1" strokeDasharray="4 6" 
                fill="none" 
                className="animate-[spin_10s_linear_infinite]" 
                opacity="0.6"
              />
              {/* Inner ring */}
              <circle 
                cx="50" cy="50" r="32" 
                stroke="#00f2ff" strokeWidth="1.5" strokeDasharray="16 8" 
                fill="none" 
                className="animate-[spin_6s_linear_infinite_reverse]" 
                opacity="0.8"
              />
              {/* Core nucleus with target indicator */}
              <circle cx="50" cy="50" r="12" fill="#00f2ff" opacity="0.15" />
              <circle cx="50" cy="50" r="4" fill="#00f2ff" className="animate-pulse" />
              
              {/* Coordinate compass marks on SVG */}
              <path d="M 50 10 L 50 16" stroke="#00f2ff" strokeWidth="1" />
              <path d="M 50 90 L 50 84" stroke="#00f2ff" strokeWidth="1" />
              <path d="M 10 50 L 16 50" stroke="#00f2ff" strokeWidth="1" />
              <path d="M 90 50 L 84 50" stroke="#00f2ff" strokeWidth="1" />
            </svg>
            
            {/* Embedded stats tag */}
            <span className="absolute bottom-1 bg-black/85 px-2 py-0.5 rounded border border-zinc-900 text-[8px] text-[#00f2ff] font-extrabold uppercase tracking-widest leading-none">
              FREQ_ACC: 100%
            </span>
          </div>

          <h2 className="text-sm font-black text-[#00f2ff] tracking-widest uppercase mb-1">
            DESTINATION_REACHED
          </h2>
          <p className="text-[10px] text-zinc-500 tracking-wider uppercase mb-5">
            COORDINATE SECTOR CALIBRATED AT 100% SUCCESS
          </p>

          <p className="text-[11px] text-zinc-400 leading-relaxed mb-6 border border-zinc-900 bg-black/60 p-3.5 rounded">
            The quantum cockpit flight runway has arrived at the central fusion node. Align all steering thrusters and clear structural hull grids to absorb primary core vector harmonics.
          </p>

          <button
            id="destination-engage-core-btn"
            onClick={handleEngageCore}
            className="w-full py-3 bg-[#00f2ff] hover:bg-[#00f2ff]/90 text-black shadow-[0_0_15px_rgba(0,242,255,0.3)] transition font-bold uppercase tracking-widest text-xs rounded cursor-pointer active:scale-97 hover:shadow-[0_0_25px_rgba(0,242,255,0.5)] flex items-center justify-center gap-1.5"
          >
            ENGAGE_QUANTUM_CORE
            <Zap className="w-4 h-4 text-black animate-[bounce_1.5s_infinite]" />
          </button>
        </div>
      )}

      {/* =======================================
          B. PHASE: EXIT (MISSION COMPLETE STATS)
          ======================================= */}
      {phase === 'EXIT' && (
        <div 
          className={`max-w-2xl w-full border border-zinc-800 bg-zinc-950/98 rounded-lg p-5 md:p-8 shadow-2xl relative transition-all duration-700 ease-out ${
            isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-zinc-700" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-zinc-700" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-zinc-700" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-zinc-700" />

          {/* Core top status header */}
          <div className="flex items-center gap-2.5 border-b border-zinc-900 pb-3 mb-4">
            <ShieldCheck className="w-6 h-6 text-emerald-500 animate-pulse" />
            <div>
              <h1 className="text-xs font-bold text-[#00f2ff] tracking-widest uppercase">SAVANT_CORE // MISSION COMPLETION LOG REPORT</h1>
              <p className="text-[9px] text-zinc-500 font-medium">TERMINAL COMPILER RECONVECT: NOMINAL DEVIATION (0.00)</p>
            </div>
          </div>

          {/* RETRO SCI-FI COMPILER COMPLETED GRAPHIC ACCENT */}
          <div className="mb-4 bg-zinc-950 border border-zinc-900 rounded p-2 px-3 text-center text-[7px] text-[#00f2ff]/75 font-mono select-none overflow-x-auto leading-tight">
            <pre className="inline-block text-left whitespace-pre">
{`   _____ _____ __     __ _____  _   _ _______    _____ ____  _____  ______
  / ____|  _  |\\ \\   / // ____|| \\ | |__   __|  / ____/ __ \\|  _ \\|  ____|
 | (___ | |_| | \\ \\_/ /| |  __  |  \\| |  | |    | |   | |  | | |_) | |__   
  \\___ \\|  _  |  \\   / | | |_ | | . \` |  | |    | |   | |  | |  _  |  __|  
  ____) | | | |   | |  | |__| | | |\\  |  | |    | |___| |__| | |_) | |____ 
 |_____/|_| |_|   |_|   \\_____| |_| \\_|  |_|     \\_____\\____/|____/|______|`}
            </pre>
          </div>

          {/* Dynamic dashboard statistics cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {/* CARD 1 */}
            <div className="bg-zinc-900/60 border border-zinc-850 p-2.5 rounded text-center">
              <span className="text-[8px] text-zinc-550 block font-bold tracking-widest">GATES_SAMPLED</span>
              <span className="text-lg font-black text-white block">05 / 05</span>
              <span className="text-[8px] text-emerald-500">NOMINAL STATE</span>
            </div>

            {/* CARD 2 */}
            <div className="bg-zinc-900/60 border border-zinc-850 p-2.5 rounded text-center">
              <span className="text-[8px] text-zinc-550 block font-bold tracking-widest">PEAK_VEL_M_S</span>
              <span className="text-lg font-black text-white block">{peakVelocity}</span>
              <span className="text-[8px] text-zinc-500">HYPER-WARP SCALE</span>
            </div>

            {/* CARD 3 */}
            <div className="bg-zinc-900/60 border border-zinc-850 p-2.5 rounded text-center">
              <span className="text-[8px] text-zinc-550 block font-bold tracking-widest">ALTITUDE_SURF</span>
              <span className="text-lg font-black text-white block">15,200 km</span>
              <span className="text-[8px] text-[#00f2ff]">COSMIC SHELF</span>
            </div>

            {/* CARD 4 */}
            <div className="bg-zinc-900/60 border border-zinc-850 p-2.5 rounded text-center">
              <span className="text-[8px] text-zinc-550 block font-bold tracking-widest">CORE_FUSION</span>
              <span className="text-lg font-black text-emerald-500 block">ENGAGED</span>
              <span className="text-[8px] text-emerald-500">SYNC_SUCCESS</span>
            </div>
          </div>

          {/* Scrolling automated Typewriter stats log box */}
          <div className="space-y-1.5 mb-8">
            <span className="text-[9px] text-zinc-500 font-bold block uppercase tracking-widest">■ CAPTAINS_FLIGHT_RECORDS :</span>
            <div 
              id="exit-typewriting-console" 
              className="w-full bg-black/80 border border-zinc-900 rounded p-4 h-56 overflow-y-auto font-mono text-[10px] text-zinc-400 select-text scrollbar-thin"
            >
              {typedLogs.map((logStr, idx) => (
                <div key={idx} className="flex gap-2 mb-1 border-b border-zinc-950 pb-1">
                  <span className="text-zinc-650 font-bold">▶</span>
                  <span className={idx === typedLogs.length - 1 ? 'text-[#00f2ff]' : ''}>
                    {logStr}
                  </span>
                </div>
              ))}
              {typedLogs.length < captainLogs.length && (
                <div className="flex items-center gap-1 text-[#00f2ff] text-[9px] p-2 animate-pulse mt-2">
                  <Cpu className="w-3.5 h-3.5 animate-spin" />
                  <span>DECRYPTING SECURE SECTOR COGNITION LOGS...</span>
                </div>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-900 pt-6">
            <div className="flex items-center gap-2 text-[9px] text-zinc-500">
              <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
              <span>COCKPIT_VEHICLE: FLUID STATE REGISTER SECURE</span>
            </div>
            <button
              id="exit-terminate-btn"
              onClick={handleTerminate}
              className="flex items-center gap-2 px-6 py-2.5 bg-neutral-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-[#00f2ff]/30 hover:shadow-[0_0_10px_rgba(0,242,255,0.15)] transition rounded cursor-pointer font-bold uppercase tracking-wider text-[11px] active:scale-95"
            >
              <LogOut className="w-4 h-4 text-zinc-400" />
              TERMINATE_SESSION
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
