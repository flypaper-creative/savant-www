import { useEffect, useRef, useCallback } from 'react';
import { useAppState } from '../contexts/AppStateContext';

export function useAudio() {
  const { pilotConfig, phase } = useAppState();
  const audioCtxRef = useRef<AudioContext | null>(null);
  const humOscRef = useRef<OscillatorNode | null>(null);
  const humGainRef = useRef<GainNode | null>(null);

  // Initialize Audio Context on user action
  const initAudioCtx = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtxClass) {
        audioCtxRef.current = new AudioCtxClass();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  }, []);

  // Continuous Cockpit Hum
  const startHum = useCallback((freq: number) => {
    initAudioCtx();
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    // Avoid double creation
    if (humOscRef.current) return;

    try {
      const oscNode = ctx.createOscillator();
      const subOscNode = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gainNode = ctx.createGain();

      // Configure Main Hum (Sine)
      oscNode.type = 'sine';
      oscNode.frequency.setValueAtTime(freq, ctx.currentTime);

      // Configure Sub Hum (Triangle/Pulse for rich tech texture)
      subOscNode.type = 'triangle';
      subOscNode.frequency.setValueAtTime(freq * 0.5, ctx.currentTime); // half frequency for rich sub-bass feel

      // Filter settings
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(120, ctx.currentTime);

      // Gain setup (soft safety volume)
      gainNode.gain.setValueAtTime(0.0, ctx.currentTime); // Fade-in
      gainNode.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 1.5); // Warm low-volume background

      // Connect
      oscNode.connect(filter);
      subOscNode.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscNode.start();
      subOscNode.start();

      humOscRef.current = oscNode;
      // Stash gain node to allow fading out and updating frequency
      humGainRef.current = gainNode;

      // Clean cleanup function for sub-osc inside refs is done on stopHum
    } catch (err) {
      console.warn('Procedural hum synthesis failed to start:', err);
    }
  }, [initAudioCtx]);

  const stopHum = useCallback(() => {
    const ctx = audioCtxRef.current;
    if (humGainRef.current && ctx) {
      const gainNode = humGainRef.current;
      try {
        gainNode.gain.cancelScheduledValues(ctx.currentTime);
        gainNode.gain.setValueAtTime(gainNode.gain.value, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);

        setTimeout(() => {
          if (humOscRef.current) {
            try {
              humOscRef.current.stop();
            } catch (e) {}
            humOscRef.current = null;
          }
          humGainRef.current = null;
        }, 450);
      } catch (err) {
        humOscRef.current = null;
        humGainRef.current = null;
      }
    }
  }, []);

  // Update Hum Pitch dynamically
  useEffect(() => {
    if (humOscRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current;
      humOscRef.current.frequency.cancelScheduledValues(ctx.currentTime);
      humOscRef.current.frequency.exponentialRampToValueAtTime(pilotConfig.humFrequency, ctx.currentTime + 0.8);
    }
  }, [pilotConfig.humFrequency]);

  // Handle phase-based hum triggers
  useEffect(() => {
    if (phase === 'FLIGHT' || phase === 'DESTINATION') {
      startHum(pilotConfig.humFrequency);
    } else {
      stopHum();
    }
    return () => {
      stopHum();
    };
  }, [phase, startHum, stopHum, pilotConfig.humFrequency]);

  // Diagnostic Blip
  const playDiagnosticBlip = useCallback((freq = 800, duration = 0.08) => {
    initAudioCtx();
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.01); // 10ms attack
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration); // decay/release

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  }, [initAudioCtx]);

  // Warp Whoosh (Gate passage flare or boost speed)
  const playWarpWhoosh = useCallback(() => {
    initAudioCtx();
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.15); // rapid rise
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.4); // quick fall

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(2000, ctx.currentTime + 0.15);
      filter.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.4);

      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.1); // attack
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4); // release

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch (e) {}
  }, [initAudioCtx]);

  // Passage Pulse for crossing a gate
  const playPassagePulse = useCallback(() => {
    initAudioCtx();
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const subOsc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(300, ctx.currentTime + 0.15);

      subOsc.type = 'triangle';
      subOsc.frequency.setValueAtTime(75, ctx.currentTime);
      subOsc.frequency.linearRampToValueAtTime(48, ctx.currentTime + 0.15);

      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.02); // sharp attack
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15); // quick release

      osc.connect(gain);
      subOsc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      subOsc.start();
      osc.stop(ctx.currentTime + 0.15);
      subOsc.stop(ctx.currentTime + 0.15);
    } catch (e) {}
  }, [initAudioCtx]);

  return {
    initAudioCtx,
    playDiagnosticBlip,
    playWarpWhoosh,
    playPassagePulse,
  };
}
