import React, { useState, useEffect } from 'react';
import { useAppState } from '../contexts/AppStateContext';
import { useAudio } from '../hooks/useAudio';
import { motion } from 'motion/react';
import { Terminal as TerminalIcon, User, Layers, ShieldAlert, Cpu, Check, Activity, ShieldCheck, Zap, Server } from 'lucide-react';

export const BootScreen: React.FC = () => {
  const { updatePilotConfig, setPhase, addTelemetryLog } = useAppState();
  const { playDiagnosticBlip, initAudioCtx } = useAudio();

  // Onboarding local state
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const [callsign, setCallsign] = useState('SAVANT_X1');
  const [division, setDivision] = useState<'RESEARCH' | 'MINING' | 'RECON' | 'WARP_CORPS'>('RESEARCH');
  const [objective, setObjective] = useState('Explore the gravitational core node boundary limits.');
  const [humFrequency, setHumFrequency] = useState(55);
  const [hudColorName, setHudColorName] = useState<'CYAN' | 'EMERALD' | 'AMBER' | 'RUBY'>('CYAN');

  // Interactive diagnostics and blueprint local states
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [calibrationProgress, setCalibrationProgress] = useState(0);
  const [calibrationStage, setCalibrationStage] = useState('SYSTEM_STANDBY_IDLE');
  const [checklist, setChecklist] = useState({
    warpLens: 'WAITING',
    acousticHum: 'WAITING',
    steerCoupling: 'WAITING',
    shieldArray: 'WAITING',
  });

  // Color mapper helper
  const getSelectedColorHex = () => {
    if (hudColorName === 'CYAN') return '#00f2ff';
    if (hudColorName === 'EMERALD') return '#10b981';
    if (hudColorName === 'AMBER') return '#f59e0b';
    if (hudColorName === 'RUBY') return '#ef4444';
    return '#00f2ff';
  };
  const themeHex = getSelectedColorHex();

  // Trigger sound feedback
  const handleSelectVal = (type: string, val: any) => {
    playDiagnosticBlip(680, 0.05);
    if (type === 'color') setHudColorName(val);
    if (type === 'div') setDivision(val);
    if (type === 'hum') setHumFrequency(val);
  };

  const runCalibration = () => {
    if (isCalibrating) return;
    initAudioCtx();
    setIsCalibrating(true);
    setCalibrationProgress(0);
    setCalibrationStage('INITIALIZING_CORE_REGISTRIES');
    playDiagnosticBlip(440, 0.1);
    
    setChecklist({
      warpLens: 'TUNING',
      acousticHum: 'WAITING',
      steerCoupling: 'WAITING',
      shieldArray: 'WAITING',
    });

    let currentProg = 0;
    const interval = setInterval(() => {
      currentProg += Math.floor(Math.random() * 12) + 8;
      if (currentProg >= 100) {
        currentProg = 100;
        clearInterval(interval);
        setIsCalibrating(false);
        setCalibrationStage('CALIBRATION_SUCCESS_NOMINAL');
        setChecklist({
          warpLens: 'NOMINAL',
          acousticHum: 'NOMINAL',
          steerCoupling: 'NOMINAL',
          shieldArray: 'NOMINAL',
        });
        playDiagnosticBlip(1040, 0.25);
        addTelemetryLog('BOOT DIAGNOSTICS: PREFLIGHT INTEGRITY CHECKS COMPLETED NOMINAL');
      } else {
        setCalibrationProgress(currentProg);
        playDiagnosticBlip(550 + currentProg * 3.5, 0.03);
        
        // Dynamic progress stage simulation
        if (currentProg > 25 && currentProg <= 50) {
          setCalibrationStage('CALIBRATING_ACOUSTIC_SYNTH_HUM');
          setChecklist(prev => ({ ...prev, warpLens: 'NOMINAL', acousticHum: 'TUNING' }));
        } else if (currentProg > 50 && currentProg <= 75) {
          setCalibrationStage('COUPLING_THRUSTER_STEER_MATRIX');
          setChecklist(prev => ({ ...prev, acousticHum: 'NOMINAL', steerCoupling: 'TUNING' }));
        } else if (currentProg > 75) {
          setCalibrationStage('CHARGING_REACTIVE_DEFLECTOR_SHIELDS');
          setChecklist(prev => ({ ...prev, steerCoupling: 'NOMINAL', shieldArray: 'TUNING' }));
        }
      }
    }, 120);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    initAudioCtx();
    
    // Play sound FX
    playDiagnosticBlip(880, 0.15);
    setTimeout(() => {
      playDiagnosticBlip(1040, 0.2);
    }, 100);

    // Save configuration variables
    updatePilotConfig({
      callsign: callsign.trim().toUpperCase() || 'SAVANT_COCKPIT',
      division,
      objective: objective.trim() || 'Classified flight core vector mapping',
      humFrequency,
      hudColorName,
    });

    // Start background logs and navigate to active INIT cinematic intro phase
    addTelemetryLog(`SECURE LOGIN VERIFIED: CALLSIGN "${callsign.toUpperCase()}" SIGNED ON`);
    addTelemetryLog(`MISSION SCOPE: ${objective}`);
    addTelemetryLog(`HUD LINKED CONFIG: ${hudColorName}`);
    
    setPhase('INIT');
  };

  const divDetails = {
    RESEARCH: 'QUANTUM CORE ANOMALY CALIBRATION & INTEGRITY SURVEY',
    MINING: 'MASSIVE DRIFTING KINETIC ASTEROID MINING & THERMOLOGY',
    RECON: 'DEEP VOID PATHFINDING & SECURE SECTOR CHRONOGRAPHY',
    WARP_CORPS: 'MAXIMUM VELOCITY WARP VECTOR FLIGHT SIMULATION',
  };

  return (
    <div id="boot-terminal-dashboard" className="relative w-full h-full flex items-center justify-center font-mono text-zinc-300 p-4 overflow-hidden select-none bg-transparent z-10">
      
      {/* Background terminal matrix scanline overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 via-transparent to-zinc-950/40 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(50deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none" />

      <div 
        className="w-full max-w-5xl border border-zinc-850 bg-zinc-950/90 backdrop-blur-md rounded-lg p-5 md:p-7 shadow-2xl relative grid grid-cols-1 lg:grid-cols-12 gap-6 transition-all duration-500 ease-out opacity-100 scale-100"
      >
        {/* Neon corner accents */}
        <div style={{ borderColor: themeHex }} className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 rounded-tl -mt-1 -ml-1 pointer-events-none opacity-85 transition-colors duration-300" />
        <div style={{ borderColor: themeHex }} className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 rounded-tr -mt-1 -mr-1 pointer-events-none opacity-85 transition-colors duration-300" />
        <div style={{ borderColor: themeHex }} className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 rounded-bl -mb-1 -ml-1 pointer-events-none opacity-85 transition-colors duration-300" />
        <div style={{ borderColor: themeHex }} className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 rounded-br -mb-1 -mr-1 pointer-events-none opacity-85 transition-colors duration-300" />

        {/* Console Header - Spans full width */}
        <div className="lg:col-span-12 flex items-center justify-between border-b border-zinc-900 pb-4 mb-2">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <TerminalIcon style={{ color: themeHex }} className="w-6 h-6 animate-pulse transition-colors duration-300" />
              <div style={{ backgroundColor: themeHex }} className="absolute inset-0 blur-md rounded-full pointer-events-none opacity-20" />
            </div>
            <div>
              <h2 style={{ color: themeHex }} className="text-xs font-black tracking-widest uppercase transition-colors duration-300">SAVANT // COCKPIT ONBOARDING CONSOLE</h2>
              <p className="text-[9px] text-zinc-500 font-medium">TERMINAL PROTOCOL REGISTER v7.14.3 // COGNITIVE INTEGRATOR</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 p-1 bg-zinc-900/60 border border-zinc-850 rounded">
            <Activity className="w-3.5 h-3.5 text-emerald-500 animate-[spin_5s_linear_infinite]" />
            <span className="text-[9px] font-bold text-emerald-500 px-1 animate-pulse">SECURE_LINK</span>
          </div>
        </div>

        {/* LEFT COLUMN: Input Configuration (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Section 1: Pilot Identification */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-zinc-400">
                <User className="w-3.5 h-3.5 text-zinc-500" />
                <label className="text-[10px] font-bold tracking-wider uppercase text-zinc-450">01_PILOT_CALLSIGN_REGISTER</label>
              </div>
              <input
                id="pilot-callsign-input"
                type="text"
                required
                maxLength={15}
                value={callsign}
                onChange={(e) => setCallsign(e.target.value.toUpperCase())}
                style={{ borderColor: `${themeHex}33`, color: themeHex }}
                className="w-full bg-zinc-900/40 border px-3 py-2 text-xs tracking-widest uppercase rounded focus:outline-none focus:ring-1 focus:ring-zinc-700 transition font-mono"
                placeholder="E.G. SAVANT_X1"
              />
            </div>

            {/* Section 2: Fleet Division */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-zinc-400">
                <Layers className="w-3.5 h-3.5 text-zinc-500" />
                <label className="text-[10px] font-bold tracking-wider uppercase text-zinc-450">02_FLEET_DIVISION_ALLOCATION</label>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[9px]">
                {(['RESEARCH', 'MINING', 'RECON', 'WARP_CORPS'] as const).map((divName) => {
                  const isActive = division === divName;
                  return (
                    <button
                      key={divName}
                      type="button"
                      onClick={() => handleSelectVal('div', divName)}
                      className={`py-2 px-1 text-center font-bold tracking-widest border transition duration-200 uppercase rounded cursor-pointer ${
                        isActive
                          ? 'bg-zinc-900 text-white font-black'
                          : 'border-zinc-850 bg-zinc-900/10 text-zinc-500 hover:text-zinc-350 hover:border-zinc-800'
                      }`}
                      style={{ borderColor: isActive ? themeHex : undefined, boxShadow: isActive ? `0 0 10px ${themeHex}22` : undefined, color: isActive ? themeHex : undefined }}
                    >
                      {divName}
                    </button>
                  );
                })}
              </div>
              <div className="bg-black/40 px-3 py-1.5 border border-zinc-900 rounded text-[9px] text-zinc-500 leading-normal">
                REGISTRY_MODULE: <span className="text-zinc-350 font-medium">{divDetails[division]}</span>
              </div>
            </div>

            {/* Section 3: Core Objective */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-zinc-400">
                <Cpu className="w-3.5 h-3.5 text-zinc-500" />
                <label className="text-[10px] font-bold tracking-wider uppercase text-zinc-450">03_TACTICAL_TARGET_OBJECTIVE</label>
              </div>
              <textarea
                id="pilot-objective-input"
                rows={2}
                maxLength={120}
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                className="w-full bg-zinc-900/30 border border-zinc-850 px-3 py-2 text-xs text-zinc-300 tracking-wide rounded focus:outline-none focus:border-zinc-700 transition font-mono"
                placeholder="Specify precise quantum coordinate goals or sector limits to scan..."
              />
            </div>

            {/* Section 4: Cockpit Hum */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-zinc-450">
                <span className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-zinc-500" />
                  <label className="text-[10px] font-bold tracking-wider uppercase">04_ACOUSTIC_DRONE_SYNTHESIZER</label>
                </span>
                <span style={{ color: themeHex }} className="text-[9px] font-extrabold tracking-widest">{humFrequency} HZ</span>
              </div>
              <div className="flex gap-2">
                {[55, 65, 75].map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => handleSelectVal('hum', freq)}
                    className={`flex-1 py-1.5 text-[9px] tracking-wide border cursor-pointer font-bold rounded transition ${
                      humFrequency === freq
                        ? 'bg-zinc-900 text-white font-extrabold'
                        : 'border-zinc-850 bg-zinc-900/10 text-zinc-500 hover:text-zinc-400 hover:border-zinc-800'
                    }`}
                    style={{ borderColor: humFrequency === freq ? themeHex : undefined, color: humFrequency === freq ? themeHex : undefined }}
                  >
                    {freq}Hz {freq === 55 ? '(Deep Sub)' : freq === 65 ? '(Cosmic Drone)' : '(Cyber Vibrand)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Section 5: Primary Color Lens tint */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold tracking-wider uppercase text-zinc-450 block">05_COCKPIT_HUD_ACCENT_TINT</label>
              <div className="grid grid-cols-4 gap-2 text-center text-[9px]">
                {([
                  { name: 'CYAN', hex: '#00f2ff', label: 'Cyan Core' },
                  { name: 'EMERALD', hex: '#10b981', label: 'E-Grid' },
                  { name: 'AMBER', hex: '#f59e0b', label: 'Solar Amber' },
                  { name: 'RUBY', hex: '#ef4444', label: 'Nova Ruby' },
                ] as const).map((colorObj) => {
                  const isActive = hudColorName === colorObj.name;
                  return (
                    <button
                      key={colorObj.name}
                      type="button"
                      onClick={() => handleSelectVal('color', colorObj.name)}
                      className={`py-1.5 px-1 text-center font-bold tracking-wide border rounded transition uppercase cursor-pointer flex flex-col items-center justify-center gap-1 ${
                        isActive
                          ? 'bg-zinc-900 text-white font-black'
                          : 'border-zinc-850 bg-zinc-900/10 text-zinc-550 hover:text-zinc-400 hover:border-zinc-800'
                      }`}
                      style={{ borderColor: isActive ? themeHex : undefined }}
                    >
                      <div 
                        className="w-2.5 h-2.5 rounded-full border border-neutral-900 animate-pulse"
                        style={{ backgroundColor: colorObj.hex }}
                      />
                      <span className="text-[7.5px] scale-95 tracking-normal font-sans">{colorObj.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Warning notice */}
            <div className="bg-amber-950/10 border border-amber-900/30 text-amber-550/80 px-3 py-2 rounded flex items-start gap-2 font-mono text-[9px] leading-relaxed">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
              <p>
                CRITICAL_NOTE: Entering hyperwarpe limits triggers hardware accelerated Canvas rendering. Execute calibration metrics to prevent chronos frame delays.
              </p>
            </div>

            {/* Submit Action */}
            <button
              id="boot-sim-validate"
              type="submit"
              style={{ backgroundColor: themeHex, boxShadow: `0 0 20px ${themeHex}33` }}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#00f2ff] hover:brightness-110 text-black shadow-lg transition font-extrabold uppercase tracking-widest text-[10px] rounded cursor-pointer active:scale-[0.98]"
            >
              ENGAGE_COCKPIT_SEQUENCE
              <Check className="w-4 h-4 text-black shrink-0" />
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: Holographic Blueprint Vectors & Interactive System Calibrator (lg:col-span-5) */}
        <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-zinc-900 pt-5 lg:pt-0 lg:pl-5 flex flex-col justify-between">
          
          {/* A. Vector Graphic (Visual Blueprint schematic corresponding to Division & Accent tint) */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold tracking-wider uppercase text-zinc-500 block">■ HOLOGRAPHIC_BLUEPRINT_RADIAL</span>
            
            <div className="w-full h-36 bg-black/40 border border-zinc-900 rounded relative flex items-center justify-center overflow-hidden">
              {/* Dynamic decorative vector mesh */}
              <svg className="w-28 h-28 opacity-80" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke={themeHex} strokeWidth="0.5" strokeDasharray="2, 4" className="animate-[spin_120s_linear_infinite]" />
                <circle cx="50" cy="50" r="35" fill="none" stroke={themeHex} strokeWidth="1" strokeDasharray="8, 2" className="animate-[spin_40s_linear_infinite_reverse]" />
                <circle cx="50" cy="50" r="20" fill="none" stroke={themeHex} strokeWidth="0.5" className="animate-pulse" />
                
                {/* Division Specific Blueprint Shapes */}
                {division === 'RESEARCH' && (
                  <>
                    <path d="M 50 15 L 50 85 M 15 50 L 85 50" stroke={themeHex} strokeWidth="0.75" />
                    <circle cx="50" cy="50" r="5" fill={themeHex} className="animate-ping" />
                  </>
                )}
                {division === 'MINING' && (
                  <>
                    <rect x="35" y="35" width="30" height="30" fill="none" stroke={themeHex} strokeWidth="0.75" className="animate-[spin_20s_linear_infinite]" />
                    <circle cx="50" cy="15" r="2.5" fill={themeHex} />
                    <circle cx="50" cy="85" r="2.5" fill={themeHex} />
                  </>
                )}
                {division === 'RECON' && (
                  <>
                    <polygon points="50,15 80,75 20,75" fill="none" stroke={themeHex} strokeWidth="0.75" className="animate-[spin_15s_linear_infinite]" />
                    <line x1="10" y1="10" x2="90" y2="90" stroke={themeHex} strokeWidth="0.5" strokeDasharray="3" />
                  </>
                )}
                {division === 'WARP_CORPS' && (
                  <>
                    <circle cx="50" cy="50" r="40" fill="none" stroke={themeHex} strokeWidth="1.5" strokeDasharray="15, 10" className="animate-[spin_8s_linear_infinite]" />
                    <line x1="50" y1="5" x2="50" y2="95" stroke={themeHex} strokeWidth="0.5" />
                  </>
                )}
              </svg>
              
              {/* Overlay labels */}
              <div className="absolute top-2 left-2 text-[8px] text-zinc-550 block font-bold">MODE: {division}_NODE</div>
              <div style={{ color: themeHex }} className="absolute bottom-2 right-2 text-[8px] font-bold tracking-wider font-mono">CORE_SCALE_VectX</div>
            </div>
          </div>

          {/* B. Interactive Diagnostice Integrator (Progress Bar & Checks) */}
          <div className="space-y-3 bg-zinc-950/40 border border-zinc-900/60 p-3 rounded mt-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-zinc-400 flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5 text-zinc-500" />
                SYSTEM_INTEGRITY_CHECK
              </span>
              <span style={{ color: themeHex }} className="text-[8px] font-black">{calibrationStage}</span>
            </div>

            {/* Micro Calibration checklist indicators */}
            <div className="grid grid-cols-2 gap-1.5 text-[8.5px]">
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${checklist.warpLens === 'NOMINAL' ? 'bg-emerald-500' : checklist.warpLens === 'TUNING' ? 'bg-amber-500 animate-ping' : 'bg-zinc-800'}`} />
                <span className="text-zinc-500 font-medium">WARP_LENS_CAL :</span>
                <span className={checklist.warpLens === 'NOMINAL' ? 'text-emerald-500' : checklist.warpLens === 'TUNING' ? 'text-amber-500' : 'text-zinc-650'}>{checklist.warpLens}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${checklist.acousticHum === 'NOMINAL' ? 'bg-emerald-500' : checklist.acousticHum === 'TUNING' ? 'bg-amber-500 animate-ping' : 'bg-zinc-800'}`} />
                <span className="text-zinc-500 font-medium">ACOUST_REVERB :</span>
                <span className={checklist.acousticHum === 'NOMINAL' ? 'text-emerald-500' : checklist.acousticHum === 'TUNING' ? 'text-amber-500' : 'text-zinc-650'}>{checklist.acousticHum}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${checklist.steerCoupling === 'NOMINAL' ? 'bg-emerald-500' : checklist.steerCoupling === 'TUNING' ? 'bg-amber-500 animate-ping' : 'bg-zinc-800'}`} />
                <span className="text-zinc-500 font-medium">STEER_COUP_BAL :</span>
                <span className={checklist.steerCoupling === 'NOMINAL' ? 'text-emerald-500' : checklist.steerCoupling === 'TUNING' ? 'text-amber-500' : 'text-zinc-650'}>{checklist.steerCoupling}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${checklist.shieldArray === 'NOMINAL' ? 'bg-emerald-500' : checklist.shieldArray === 'TUNING' ? 'bg-amber-500 animate-ping' : 'bg-zinc-800'}`} />
                <span className="text-zinc-500 font-medium">SHIELD_ARR_CHG :</span>
                <span className={checklist.shieldArray === 'NOMINAL' ? 'text-emerald-500' : checklist.shieldArray === 'TUNING' ? 'text-amber-500' : 'text-zinc-650'}>{checklist.shieldArray}</span>
              </div>
            </div>

            {/* Calibration Progress Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[8px] text-zinc-500">
                <span>CALIBRATION_COMPLETION</span>
                <span className="text-zinc-300 font-bold">{calibrationProgress}%</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-900 rounded overflow-hidden">
                <div 
                  className="h-full transition-all duration-100 rounded"
                  style={{ width: `${calibrationProgress}%`, backgroundColor: themeHex, boxShadow: `0 0 8px ${themeHex}` }}
                />
              </div>
            </div>

            {/* Trigger Button */}
            <button
              type="button"
              id="boot-run-calibration-btn"
              onClick={runCalibration}
              disabled={isCalibrating}
              className={`w-full py-1.5 rounded text-[8.5px] tracking-wider font-extrabold uppercase transition border text-center cursor-pointer ${
                isCalibrating
                  ? 'border-neutral-800 text-zinc-600 bg-neutral-950 animate-pulse'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 active:scale-98'
              }`}
            >
              {isCalibrating ? 'DIAGNOSING_COCKPIT_VEHICLE...' : 'RUN_COCKPIT_INTEGRITY_TEST'}
            </button>
          </div>

          {/* C. Terminal Kernel logger dumps (Live dump) */}
          <div className="space-y-1 mt-3">
            <span className="text-[10px] font-bold tracking-wider uppercase text-zinc-500 block">■ KERNEL_CORE_LOGS</span>
            <div className="w-full h-20 bg-black/80 border border-zinc-900 rounded p-2 text-[8px] text-zinc-550 leading-relaxed overflow-y-auto whitespace-pre font-mono">
              <span style={{ color: themeHex }}>[SUCCESS] CONNECTED TO COCKPIT_DISPLAY_Z_COORDINATOR</span><br />
              <span>[OK] MOUNTING SOUND_SYSTEM_SYNTHESIZER... FREQ {humFrequency}HZ</span><br />
              <span>[OK] COMPILING GRAPHICS PIPELINE GLTF LOADER READY</span><br />
              <span>[K_INFO] CHRONOS FLIGHT PATH DETECTED LIMITS NOMINAL</span><br />
              <span className="animate-pulse">[IDLE] WAITING FOR FLIGHT JUMP COGNITION TO BE ENGAGED...</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
