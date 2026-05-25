import React, { useState, useEffect, useRef } from 'react';
import { soundManager } from '../utils/sound';

interface DecompilerProps {
  active: boolean;
  onClose: () => void;
}

export const Decompiler: React.FC<DecompilerProps> = ({ active, onClose }) => {
  // Default values
  const defaults = {
    accentHue: 73,
    displaySpacing: -0.03,
    layoutGap: 1.0,
    noiseOpacity: 0.045,
    masterPitch: 1.0,
  };

  // Live overrides states
  const [accentHue, setAccentHue] = useState<number>(defaults.accentHue);
  const [displaySpacing, setDisplaySpacing] = useState<number>(defaults.displaySpacing);
  const [layoutGap, setLayoutGap] = useState<number>(defaults.layoutGap);
  const [noiseOpacity, setNoiseOpacity] = useState<number>(defaults.noiseOpacity);
  const [masterPitch, setMasterPitch] = useState<number>(defaults.masterPitch);

  const [logs, setLogs] = useState<string[]>([
    'SYS_INIT: decompiler module active.',
    'SYS_INIT: monitoring custom variables.',
  ]);

  const [isRebooting, setIsRebooting] = useState<boolean>(false);

  // References
  const consoleRef = useRef<HTMLDivElement>(null);
  const soundThrottleRef = useRef<number>(0);

  // Auto scroll console logs to bottom
  useEffect(() => {
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [logs]);

  // Sync variables changes to document elements & sound manager
  useEffect(() => {
    if (isRebooting) return;
    document.documentElement.style.setProperty('--accent-h', accentHue.toString());
  }, [accentHue, isRebooting]);

  useEffect(() => {
    if (isRebooting) return;
    document.documentElement.style.setProperty('--display-letter-spacing', `${displaySpacing}em`);
  }, [displaySpacing, isRebooting]);

  useEffect(() => {
    if (isRebooting) return;
    document.documentElement.style.setProperty('--layout-gap-mult', layoutGap.toString());
  }, [layoutGap, isRebooting]);

  useEffect(() => {
    if (isRebooting) return;
    document.documentElement.style.setProperty('--noise-opacity', noiseOpacity.toString());
  }, [noiseOpacity, isRebooting]);

  useEffect(() => {
    if (isRebooting) return;
    soundManager.setPitchMultiplier(masterPitch);
  }, [masterPitch, isRebooting]);

  // Status check - are properties modified?
  const isModified =
    accentHue !== defaults.accentHue ||
    displaySpacing !== defaults.displaySpacing ||
    layoutGap !== defaults.layoutGap ||
    noiseOpacity !== defaults.noiseOpacity ||
    masterPitch !== defaults.masterPitch;

  // Add line to console log
  const addLog = (msg: string) => {
    setLogs((prev) => {
      const updated = [...prev, msg];
      if (updated.length > 50) {
        return updated.slice(updated.length - 50);
      }
      return updated;
    });
  };

  // Throttled sound plays for sliders
  const playThrottledTick = () => {
    const now = Date.now();
    if (now - soundThrottleRef.current > 45) {
      soundManager.playTick();
      soundThrottleRef.current = now;
    }
  };

  // Handlers for sliders
  const handleAccentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    setAccentHue(val);
    playThrottledTick();
    addLog(`SYS_SET: VAR_ACCENT_HUE = ${val}`);
  };

  const handleSpacingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setDisplaySpacing(val);
    playThrottledTick();
    addLog(`SYS_SET: VAR_FONT_SPACING = ${val}em`);
  };

  const handleGapChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setLayoutGap(val);
    playThrottledTick();
    addLog(`SYS_SET: VAR_GAP_MULTIPLIER = ${val.toFixed(2)}x`);
  };

  const handleNoiseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setNoiseOpacity(val);
    playThrottledTick();
    addLog(`SYS_SET: VAR_NOISE_OPACITY = ${val.toFixed(3)}`);
  };

  const handlePitchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setMasterPitch(val);
    playThrottledTick();
    addLog(`SYS_SET: VAR_SYNTH_PITCH_MULT = ${val.toFixed(2)}x`);
  };

  // Custom Sequential Reboot Sequence
  const handleReboot = () => {
    if (isRebooting) return;
    setIsRebooting(true);
    
    // Play dramatic shut down sweep sound
    soundManager.playShutdown();

    const rebootSteps = [
      { time: 0, log: 'SYS_WARN: INITIALIZING CORE REBOOT SEQUENCE...' },
      { time: 150, log: 'sys_restore: terminating user_inject overrides...' },
      { time: 300, log: `sys_restore: resetting accent color hue -> ${defaults.accentHue}` },
      { time: 450, log: `sys_restore: resetting letter spacing -> ${defaults.displaySpacing}em` },
      { time: 600, log: `sys_restore: resetting layout gap multiplier -> ${defaults.layoutGap}` },
      { time: 750, log: `sys_restore: resetting noise opacity -> ${defaults.noiseOpacity}` },
      { time: 900, log: `sys_restore: resetting master synthesizer pitch coefficient -> ${defaults.masterPitch}` },
      { time: 1050, log: 'sys_restore: building core assets and compiling stylesheets...' },
      { time: 1200, log: 'system_reboot: CORE_V1.0 INITIALIZED SUCCESSFULLY [STABLE]' }
    ];

    rebootSteps.forEach((step) => {
      setTimeout(() => {
        addLog(step.log);
        soundManager.playTick();

        // Specific actions midway or at the end
        if (step.time === 300) {
          document.documentElement.style.setProperty('--accent-h', defaults.accentHue.toString());
        }
        if (step.time === 450) {
          document.documentElement.style.setProperty('--display-letter-spacing', `${defaults.displaySpacing}em`);
        }
        if (step.time === 600) {
          document.documentElement.style.setProperty('--layout-gap-mult', defaults.layoutGap.toString());
        }
        if (step.time === 750) {
          document.documentElement.style.setProperty('--noise-opacity', defaults.noiseOpacity.toString());
        }
        if (step.time === 900) {
          soundManager.setPitchMultiplier(defaults.masterPitch);
        }

        if (step.time === 1200) {
          // Play transition complete burst
          soundManager.playStaticBurst();
          
          // Clear states back to defaults
          setAccentHue(defaults.accentHue);
          setDisplaySpacing(defaults.displaySpacing);
          setLayoutGap(defaults.layoutGap);
          setNoiseOpacity(defaults.noiseOpacity);
          setMasterPitch(defaults.masterPitch);
          setIsRebooting(false);
        }
      }, step.time);
    });
  };

  return (
    <div className={`decompiler-drawer ${active ? 'active' : ''}`}>
      <div className="decompiler-header">
        <span className="decompiler-title">DECOMPILER_HUD // V1.1</span>
        <button 
          className="decompiler-close-btn"
          onClick={() => {
            soundManager.playClick();
            onClose();
          }}
        >
          [ X ]
        </button>
      </div>

      <div className="decompiler-status-line">
        <span className={`decompiler-status-indicator ${isModified ? 'modified' : 'stable'}`}></span>
        <span>
          {isRebooting
            ? 'SYSTEM STATUS: REBOOTING...'
            : isModified
            ? 'SYSTEM STATUS: MODIFIED // OVERRIDDEN'
            : 'SYSTEM STATUS: STABLE // CORE_V1.0'}
        </span>
      </div>

      <div className="decompiler-controls-list">
        {/* Slider 1: Accent Color Hue */}
        <div className="decompiler-slider-group">
          <div className="decompiler-slider-info">
            <span className="decompiler-slider-name">01 // ACCENT HUE</span>
            <span className="decompiler-slider-val">{accentHue}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="360"
            value={accentHue}
            onChange={handleAccentChange}
            disabled={isRebooting}
            className="decompiler-range"
          />
        </div>

        {/* Slider 2: Font Title Spacing */}
        <div className="decompiler-slider-group">
          <div className="decompiler-slider-info">
            <span className="decompiler-slider-name">02 // TITLE SPACING</span>
            <span className="decompiler-slider-val">{displaySpacing.toFixed(2)}em</span>
          </div>
          <input
            type="range"
            min="-0.08"
            max="0.25"
            step="0.01"
            value={displaySpacing}
            onChange={handleSpacingChange}
            disabled={isRebooting}
            className="decompiler-range"
          />
        </div>

        {/* Slider 3: Layout Gap Multiplier */}
        <div className="decompiler-slider-group">
          <div className="decompiler-slider-info">
            <span className="decompiler-slider-name">03 // LAYOUT GAP</span>
            <span className="decompiler-slider-val">{layoutGap.toFixed(2)}x</span>
          </div>
          <input
            type="range"
            min="0.20"
            max="2.50"
            step="0.05"
            value={layoutGap}
            onChange={handleGapChange}
            disabled={isRebooting}
            className="decompiler-range"
          />
        </div>

        {/* Slider 4: Noise Density */}
        <div className="decompiler-slider-group">
          <div className="decompiler-slider-info">
            <span className="decompiler-slider-name">04 // NOISE OVERLAY</span>
            <span className="decompiler-slider-val">{(noiseOpacity * 100).toFixed(1)}%</span>
          </div>
          <input
            type="range"
            min="0.00"
            max="0.25"
            step="0.005"
            value={noiseOpacity}
            onChange={handleNoiseChange}
            disabled={isRebooting}
            className="decompiler-range"
          />
        </div>

        {/* Slider 5: Synth Audio Pitch */}
        <div className="decompiler-slider-group">
          <div className="decompiler-slider-info">
            <span className="decompiler-slider-name">05 // SYNTH PITCH</span>
            <span className="decompiler-slider-val">{masterPitch.toFixed(2)}x</span>
          </div>
          <input
            type="range"
            min="0.40"
            max="2.50"
            step="0.05"
            value={masterPitch}
            onChange={handlePitchChange}
            disabled={isRebooting}
            className="decompiler-range"
          />
        </div>
      </div>

      {/* Terminal logs viewer */}
      <div className="decompiler-console" ref={consoleRef}>
        {logs.map((log, index) => (
          <div key={index} className="decompiler-console-line">
            &gt; {log}
          </div>
        ))}
      </div>

      {/* Reset Emergency button */}
      <button
        onClick={() => {
          soundManager.playClick();
          handleReboot();
        }}
        disabled={isRebooting || !isModified}
        className="decompiler-reset-btn"
      >
        {isRebooting ? 'Re-Compiling...' : 'Reset Core // Re-Compile'}
      </button>
    </div>
  );
};
