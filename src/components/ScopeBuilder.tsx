import React, { useState, useEffect } from 'react';
import { soundManager } from '../utils/sound';

type ProjectType = 'landing' | 'brand' | 'app';
type MotionComplexity = 'static' | 'motion' | 'gl3d';
type SoundDesign = 'silent' | 'tactile';
type TimelineSpeed = 'standard' | 'express';

// Games types
type GameStatus = 'inactive' | 'menu' | 'playing' | 'won';
type SelectedGame = 'optics' | 'flow' | 'tumbler';

export const ScopeBuilder: React.FC = () => {
  const [projectType, setProjectType] = useState<ProjectType>('brand');
  const [motionComplexity, setMotionComplexity] = useState<MotionComplexity>('motion');
  const [soundDesign, setSoundDesign] = useState<SoundDesign>('tactile');
  const [timelineSpeed, setTimelineSpeed] = useState<TimelineSpeed>('standard');

  // Hacker Game States
  const [hackerPassActive, setHackerPassActive] = useState<boolean>(false);
  const [gameStatus, setGameStatus] = useState<GameStatus>('inactive');
  const [selectedGame, setSelectedGame] = useState<SelectedGame | null>(null);

  // Hacking Minigames State Variables
  const [opticsMirrors, setOpticsMirrors] = useState<string[]>(['\\', '/', '\\', '/']);
  const [flowRotations, setFlowRotations] = useState<number[]>([90, 0, 180, 270, 0, 90, 0, 180, 90]);
  const [lockedCount, setLockedCount] = useState<number>(0);
  const [activeIndices, setActiveIndices] = useState<number[]>([0, 0, 0, 0]);

  // Interactive Auditory Triggers
  const handleSelectType = (val: ProjectType) => {
    setProjectType(val);
    soundManager.playClick();
  };

  const handleSelectMotion = (val: MotionComplexity) => {
    setMotionComplexity(val);
    soundManager.playClick();
  };

  const handleSelectSound = (val: SoundDesign) => {
    setSoundDesign(val);
    soundManager.playClick();
  };

  const handleSelectTimeline = (val: TimelineSpeed) => {
    setTimelineSpeed(val);
    soundManager.playClick();
  };

  // Calculations for pricing, timeline, and tech suggestions
  const calculatePricingAndTech = () => {
    let basePrice = 2500;
    let typeLabel = 'Landing Page';
    let techStack = 'Vite / TS / Vanilla CSS';

    if (projectType === 'brand') {
      basePrice = 4500;
      typeLabel = 'Brand Experience';
      techStack = 'React / TS / GSAP ScrollTrigger';
    } else if (projectType === 'app') {
      basePrice = 7500;
      typeLabel = 'Custom Web App';
      techStack = 'Next.js / TS / Framer Motion / DB';
    }

    // Motion Multipliers
    let motionLabel = 'Static Minimalist';
    let motionMultiplier = 1.0;
    if (motionComplexity === 'motion') {
      motionLabel = 'Rich Kinetic Motion';
      motionMultiplier = 1.25;
      if (projectType !== 'landing') {
        techStack += ' / GSAP Motion';
      }
    } else if (motionComplexity === 'gl3d') {
      motionLabel = 'Immersive 3D / WebGL';
      motionMultiplier = 1.5;
      techStack += ' / Three.js / Shaders';
    }

    // Sound Additions
    let soundLabel = 'Muted';
    let soundPrice = 0;
    if (soundDesign === 'tactile') {
      soundLabel = 'Tactile Audio Feedback';
      soundPrice = 500;
      techStack += ' / Web Audio API';
    }

    // Speed Multipliers
    let timelineLabel = 'Standard (4-6 weeks)';
    let speedMultiplier = 1.0;
    let normalSpeedMultiplier = 1.0;
    if (timelineSpeed === 'express') {
      normalSpeedMultiplier = 1.4;
      if (hackerPassActive) {
        timelineLabel = 'Express Priority (Hacked)';
        speedMultiplier = 1.0; // waived
      } else {
        timelineLabel = 'Express Priority (2 weeks)';
        speedMultiplier = 1.4;
      }
    }

    // Price formula
    const normalPrice = Math.round((basePrice * motionMultiplier * normalSpeedMultiplier) + soundPrice);
    const finalPrice = Math.round((basePrice * motionMultiplier * speedMultiplier) + soundPrice);
    const hackerDiscount = normalPrice - finalPrice;
    
    // Create Range
    const priceRangeLow = Math.round(finalPrice * 0.9);
    const priceRangeHigh = Math.round(finalPrice * 1.1);

    return {
      typeLabel,
      motionLabel,
      soundLabel,
      timelineLabel,
      techStack,
      priceRange: `$${priceRangeLow.toLocaleString()} - $${priceRangeHigh.toLocaleString()}`,
      weeks: timelineSpeed === 'express' ? '2 Weeks' : projectType === 'landing' ? '3-4 Weeks' : '6 Weeks',
      hackerDiscount,
      normalPrice,
      finalPrice
    };
  };

  const calc = calculatePricingAndTech();

  // Create Email Mailto Payload
  const getMailtoUrl = () => {
    const subjectPrefix = hackerPassActive ? '[HACKER_PASS UNLOCKED] ' : '';
    const subject = encodeURIComponent(`${subjectPrefix}Project Scope: Custom ${calc.typeLabel} Setup`);
    const promoBody = hackerPassActive 
      ? `PROMO STATUS: HACKER_PASS VALIDATED (-40% Express Surcharge Waived)\n`
      : '';
    const body = encodeURIComponent(
`Hi Aditya,

I used the Scope Blueprint Builder on your portfolio to configure a project:

PROJECT DETAILS
---------------
- Type: ${calc.typeLabel}
- Visual Polish: ${calc.motionLabel}
- Sound Design: ${calc.soundLabel}
- Delivery Timeline: ${calc.timelineLabel}
${promoBody}
SYSTEM PARAMETERS
-----------------
- Suggested Architecture: ${calc.techStack}
- Estimated Timeline: ${calc.weeks}
- Configured Budget Range: ${calc.priceRange}

Let's build this benchmark piece.

Best regards,`
    );

    return `mailto:hello@aditya.work?subject=${subject}&body=${body}`;
  };

  const getOpticsPath = () => {
    const path: [number, number][] = [[0, 0]];
    let currR = 0;
    let currC = 0;
    let dr = 0;
    let dc = 1;
    
    for (let step = 0; step < 30; step++) {
      let nextR = currR + dr;
      let nextC = currC + dc;
      if (nextR < 0 || nextR > 4 || nextC < 0 || nextC > 4) {
        break;
      }
      path.push([nextR, nextC]);
      currR = nextR;
      currC = nextC;
      
      if (currR === 0 && currC === 4) {
        const mirror = opticsMirrors[0];
        if (mirror === '/') { dr = 1; dc = 0; } else { dr = -1; dc = 0; }
      } else if (currR === 2 && currC === 4) {
        const mirror = opticsMirrors[1];
        if (mirror === '\\') { dr = 0; dc = -1; } else { dr = 0; dc = 1; }
      } else if (currR === 2 && currC === 0) {
        const mirror = opticsMirrors[2];
        if (mirror === '/') { dr = 1; dc = 0; } else { dr = -1; dc = 0; }
      } else if (currR === 4 && currC === 0) {
        const mirror = opticsMirrors[3];
        if (mirror === '\\') { dr = 0; dc = 1; } else { dr = 0; dc = -1; }
      }
      
      if (currR === 4 && currC === 4) {
        break;
      }
    }
    return path;
  };

  const toggleMirror = (idx: number) => {
    soundManager.playTick();
    setOpticsMirrors(prev => {
      const updated = [...prev];
      updated[idx] = updated[idx] === '/' ? '\\' : '/';
      return updated;
    });
  };

  const rotateFlowTile = (idx: number) => {
    soundManager.playTick();
    setFlowRotations(prev => {
      const updated = [...prev];
      updated[idx] = (updated[idx] + 90) % 360;
      return updated;
    });
  };

  const lockActiveColumn = () => {
    const isTargetMatched = activeIndices[lockedCount] === 0;
    if (isTargetMatched) {
      soundManager.playClick();
      setLockedCount(prev => prev + 1);
    } else {
      soundManager.playShutdown();
      setLockedCount(0);
    }
  };

  const resetGameStates = () => {
    setGameStatus('inactive');
    setSelectedGame(null);
    setOpticsMirrors(['\\', '/', '\\', '/']);
    setFlowRotations([90, 0, 180, 270, 0, 90, 0, 180, 90]);
    setLockedCount(0);
    setActiveIndices([0, 0, 0, 0]);
  };

  const handleGameVictory = () => {
    soundManager.playStaticBurst();
    setHackerPassActive(true);
    setTimelineSpeed('express'); // Auto-select express timeline priority
    setGameStatus('won');
  };

  // Game Victory Verification Hooks
  useEffect(() => {
    if (selectedGame === 'optics' && gameStatus === 'playing') {
      const path = getOpticsPath();
      const last = path[path.length - 1];
      if (last && last[0] === 4 && last[1] === 4) {
        handleGameVictory();
      }
    }
  }, [opticsMirrors, selectedGame, gameStatus]);

  useEffect(() => {
    if (selectedGame === 'flow' && gameStatus === 'playing') {
      const won = 
        flowRotations[3] % 180 === 0 && 
        flowRotations[4] % 360 === 0 && 
        flowRotations[7] % 360 === 0 && 
        flowRotations[8] % 180 === 0;
      if (won) {
        handleGameVictory();
      }
    }
  }, [flowRotations, selectedGame, gameStatus]);

  useEffect(() => {
    if (selectedGame === 'tumbler' && gameStatus === 'playing') {
      if (lockedCount >= 4) {
        handleGameVictory();
        return;
      }
      
      const interval = setInterval(() => {
        setActiveIndices(prev => {
          const updated = [...prev];
          updated[lockedCount] = (updated[lockedCount] + 1) % 8;
          return updated;
        });
      }, 320);
      
      return () => clearInterval(interval);
    }
  }, [lockedCount, selectedGame, gameStatus]);

  // Mini Games Renderers
  const renderOpticsGame = () => {
    const pathPoints = getOpticsPath();
    const dAttr = pathPoints.map((pt, i) => {
      const x = pt[1] * 20 + 10;
      const y = pt[0] * 20 + 10;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    return (
      <div className="game-optics-container">
        <div className="game-instructions">ALIGN MIRRORS [ \ / ] TO ROUTE LASER PATH TO CORE (4,4)</div>
        <div className="optics-grid">
          <div className="optics-dots-bg"></div>
          <div className="grid-label emitter-label">IN</div>
          <div className="grid-label core-label">CORE</div>

          <button onClick={() => toggleMirror(0)} className="mirror-btn" style={{ top: '10%', left: '90%' }}>
            {opticsMirrors[0]}
          </button>
          <button onClick={() => toggleMirror(1)} className="mirror-btn" style={{ top: '50%', left: '90%' }}>
            {opticsMirrors[1]}
          </button>
          <button onClick={() => toggleMirror(2)} className="mirror-btn" style={{ top: '50%', left: '10%' }}>
            {opticsMirrors[2]}
          </button>
          <button onClick={() => toggleMirror(3)} className="mirror-btn" style={{ top: '90%', left: '10%' }}>
            {opticsMirrors[3]}
          </button>

          <svg className="optics-laser-svg" viewBox="0 0 100 100">
            <path d={dAttr} className="laser-path-line" />
          </svg>
        </div>
      </div>
    );
  };

  const renderFlowGame = () => {
    const isFlowActive = (idx: number) => {
      if (idx === 3) return flowRotations[3] % 180 === 0;
      if (idx === 4) return flowRotations[3] % 180 === 0 && flowRotations[4] % 360 === 0;
      if (idx === 7) return flowRotations[3] % 180 === 0 && flowRotations[4] % 360 === 0 && flowRotations[7] % 360 === 0;
      if (idx === 8) return flowRotations[3] % 180 === 0 && flowRotations[4] % 360 === 0 && flowRotations[7] % 360 === 0 && flowRotations[8] % 180 === 0;
      return false;
    };

    return (
      <div className="game-flow-container">
        <div className="game-instructions">ROTATE SEGMENTS [ ↴ — ] TO CONNECT INPUT PIPELINE TO MAIN CORE</div>
        <div className="flow-grid">
          <div className="flow-label inlet-label">IN</div>
          <div className="flow-label outlet-label">CORE</div>
          {[...Array(9)].map((_, i) => {
            const isClickable = i === 3 || i === 4 || i === 7 || i === 8;
            const active = isFlowActive(i);
            
            return (
              <div 
                key={i} 
                className={`flow-tile ${isClickable ? 'clickable' : 'static'} ${active ? 'active' : ''}`}
                onClick={isClickable ? () => rotateFlowTile(i) : undefined}
                style={isClickable ? { transform: `rotate(${flowRotations[i]}deg)` } : undefined}
              >
                {i === 3 && <div className="pipe straight-pipe"></div>}
                {i === 4 && <div className="pipe corner-pipe left-bottom"></div>}
                {i === 7 && <div className="pipe corner-pipe top-right"></div>}
                {i === 8 && <div className="pipe straight-pipe"></div>}
                {!isClickable && <div className="pipe-dot"></div>}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderTumblerGame = () => {
    const pools = [
      ['H', 'O', 'S', '4', 'X', 'B', 'P', '7'],
      ['A', 'K', 'L', '9', 'T', 'G', 'Z', '5'],
      ['C', 'W', 'P', 'R', 'Y', '6', 'E', 'Q'],
      ['K', 'M', 'V', '2', 'J', 'N', 'F', '9']
    ];

    return (
      <div className="game-tumbler-container">
        <div className="game-instructions">LOCK COLUMN WHEN CYCLING LETTER FITS THE LIME KEYHOLE LINE</div>
        <div className="tumbler-screen">
          <div className="tumbler-crosshair"></div>
          
          <div className="tumblers-wrapper">
            {[...Array(4)].map((_, colIdx) => {
              const activeIndex = activeIndices[colIdx];
              const letter = pools[colIdx][activeIndex];
              const isLocked = colIdx < lockedCount;
              const isSpinning = colIdx === lockedCount;
              
              return (
                <div 
                  key={colIdx} 
                  className={`tumbler-column ${isLocked ? 'locked' : ''} ${isSpinning ? 'spinning' : 'idle'}`}
                >
                  <div className="tumbler-letter-glow">
                    {isLocked ? pools[colIdx][0] : letter}
                  </div>
                  <div className="tumbler-col-label">
                    TUMBLER_{colIdx + 1}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button 
          onClick={lockActiveColumn}
          disabled={lockedCount >= 4}
          className="tumbler-lock-btn"
        >
          {lockedCount >= 4 ? 'DECRYPTED' : `LOCK TUMBLER [ ${lockedCount === 0 ? 'H' : lockedCount === 1 ? 'A' : lockedCount === 2 ? 'C' : 'K'} ]`}
        </button>
      </div>
    );
  };

  return (
    <section 
      id="scope-builder" 
      className="section-container"
      data-blueprint-info="section#scope-builder | padding: 6rem 5vw | custom pricing engine"
    >
      <div className="projects-header" style={{ marginBottom: '3.5rem' }}>
        <span className="mono-label">Interactive Configurator</span>
        <h2 className="display-title" style={{ marginTop: '1rem', fontSize: '5vw' }}>
          SCOPE & BUDGET BLUEPRINT
        </h2>
      </div>

      <div className="builder-layout">
        {/* Left Side: Controls */}
        <div className="builder-controls" data-blueprint-info="div.builder-controls | flex: column | gap: 2rem">
          {/* 1. Project Type Selector */}
          <div className="control-group">
            <div className="control-label mono-label">01 // Project Type</div>
            <div className="control-buttons">
              {(['landing', 'brand', 'app'] as ProjectType[]).map((type) => (
                <button
                  key={type}
                  className={`control-btn ${projectType === type ? 'active' : ''}`}
                  onClick={() => handleSelectType(type)}
                  onMouseEnter={() => soundManager.playTick()}
                >
                  {type === 'landing' ? 'Landing Page' : type === 'brand' ? 'Brand Experience' : 'Custom Web App'}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Visual Polish Selector */}
          <div className="control-group">
            <div className="control-label mono-label">02 // Visual Polish</div>
            <div className="control-buttons">
              {(['static', 'motion', 'gl3d'] as MotionComplexity[]).map((level) => (
                <button
                  key={level}
                  className={`control-btn ${motionComplexity === level ? 'active' : ''}`}
                  onClick={() => handleSelectMotion(level)}
                  onMouseEnter={() => soundManager.playTick()}
                >
                  {level === 'static' ? 'Static minimal' : level === 'motion' ? 'Kinetic Motion' : 'Immersive 3D'}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Audio Selector */}
          <div className="control-group">
            <div className="control-label mono-label">03 // Sound Synthesis</div>
            <div className="control-buttons">
              {(['silent', 'tactile'] as SoundDesign[]).map((sound) => (
                <button
                  key={sound}
                  className={`control-btn ${soundDesign === sound ? 'active' : ''}`}
                  onClick={() => handleSelectSound(sound)}
                  onMouseEnter={() => soundManager.playTick()}
                >
                  {sound === 'silent' ? 'Muted' : 'Tactile Sound'}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Timeline Speed Selector */}
          <div className="control-group">
            <div className="control-label mono-label">04 // Timeline Priority</div>
            <div className="control-buttons">
              {(['standard', 'express'] as TimelineSpeed[]).map((speed) => (
                <button
                  key={speed}
                  className={`control-btn ${timelineSpeed === speed ? 'active' : ''}`}
                  onClick={() => handleSelectTimeline(speed)}
                  onMouseEnter={() => soundManager.playTick()}
                >
                  {speed === 'standard' ? 'Standard Scroll' : 'Express (2 Weeks)'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center: Live Vector Blueprint Simulator & Game Box Wrapper */}
        <div className="builder-simulator-wrapper" style={{ position: 'relative' }}>
          <div 
            className={`builder-simulator ${gameStatus !== 'inactive' ? 'hacker-console-mode' : ''} ${hackerPassActive ? 'won-state' : ''}`}
            data-blueprint-info="div.builder-simulator | aspect: 4/3 | interactive console"
          >
          <div className="viewport-header">
            <span className="viewport-dot"></span>
            <span className="viewport-dot"></span>
            <span className="viewport-dot"></span>
            <span className="viewport-title">
              {gameStatus === 'playing' 
                ? `SECURITY_OVERRIDE_RUNNING // BYPASS_0${selectedGame === 'optics' ? '1' : selectedGame === 'flow' ? '2' : '3'}` 
                : gameStatus === 'menu'
                ? 'SYS_BREACH_MENU // SELECTION_CONSOLE'
                : gameStatus === 'won'
                ? 'SYS_BREACH_SUCCESS // KEY_INJECTED'
                : `SIMULATOR_V1.0 // ${projectType.toUpperCase()}`}
            </span>
          </div>

          <div className="viewport-content">
            {/* 1. Inactive View: Show default visualizers + play button overlay */}
            {gameStatus === 'inactive' && (
              <>
                {/* Standard visualizer mesh/layout */}
                {motionComplexity === 'gl3d' && (
                  <div className="gl3d-wireframe-grid">
                    <div className="grid-plane"></div>
                    <div className="grid-mesh-sphere">
                      {[...Array(6)].map((_, i) => (
                        <span key={i} className="sphere-ring" style={{ transform: `rotateY(${i * 30}deg)` }}></span>
                      ))}
                    </div>
                  </div>
                )}

                {motionComplexity === 'motion' && (
                  <svg className="motion-vector-overlay" viewBox="0 0 400 250">
                    <path 
                      d="M 20 20 C 120 200, 280 50, 380 230" 
                      fill="none" 
                      stroke="rgba(202, 255, 0, 0.15)" 
                      strokeWidth="1.5"
                      strokeDasharray="6,6" 
                    />
                    <path 
                      d="M 20 230 C 120 50, 280 200, 380 20" 
                      fill="none" 
                      stroke="rgba(202, 255, 0, 0.15)" 
                      strokeWidth="1.5"
                      strokeDasharray="6,6" 
                    />
                    <circle r="4" fill="var(--accent)">
                      <animateMotion dur="6s" repeatCount="indefinite" path="M 20 20 C 120 200, 280 50, 380 230" />
                    </circle>
                    <circle r="4" fill="var(--accent)">
                      <animateMotion dur="5s" repeatCount="indefinite" path="M 20 230 C 120 50, 280 200, 380 20" />
                    </circle>
                  </svg>
                )}

                {projectType === 'landing' && (
                  <div className="layout-sim-landing">
                    <div className="sim-block header-bar">header wire</div>
                    <div className="sim-block hero-box">hero typography container</div>
                    <div className="sim-block footer-bar">footer wire</div>
                  </div>
                )}

                {projectType === 'brand' && (
                  <div className="layout-sim-brand">
                    <div className="sim-block nav-sidebar">navigation</div>
                    <div className="layout-sim-brand-right">
                      <div className="sim-block content-grid-item">showcase 01</div>
                      <div className="sim-block content-grid-item">showcase 02</div>
                    </div>
                  </div>
                )}

                {projectType === 'app' && (
                  <div className="layout-sim-app">
                    <div className="sim-block app-nav">nav</div>
                    <div className="layout-sim-app-grid">
                      <div className="sim-block cell">data chart</div>
                      <div className="sim-block cell">activity</div>
                      <div className="sim-block cell-wide">metrics logs</div>
                    </div>
                  </div>
                )}

                {soundDesign === 'tactile' && (
                  <div className="sim-sound-eq" data-blueprint-info="waves | AudioContext Active">
                    <div className="eq-bar bar1"></div>
                    <div className="eq-bar bar2"></div>
                    <div className="eq-bar bar3"></div>
                    <div className="eq-bar bar4"></div>
                  </div>
                )}

                {/* Overlaid system bypass invite trigger */}
                <div className="hacker-invite-overlay">
                  <button 
                    onClick={() => { soundManager.playClick(); setGameStatus('menu'); }}
                    className="hacker-invite-btn"
                  >
                    [ SYSTEM OVERRIDE: BYPASS FIREWALL FOR UPGRADE ]
                  </button>
                </div>
              </>
            )}

            {/* 2. Menu View */}
            {gameStatus === 'menu' && (
              <div className="hacker-console-menu">
                <div className="console-menu-title">SELECT SECURITY BYPASS PROTOCOL:</div>
                <div className="console-menu-options">
                  <button 
                    onClick={() => { soundManager.playClick(); setSelectedGame('optics'); setGameStatus('playing'); }}
                    className="console-opt-btn"
                  >
                    01 // [ OPTIC BOUNCE ] - ALIGN LAZER PATH
                  </button>
                  <button 
                    onClick={() => { soundManager.playClick(); setSelectedGame('flow'); setGameStatus('playing'); }}
                    className="console-opt-btn"
                  >
                    02 // [ FLOW ROUTER ] - ROUTE MOTHERBOARD PIPES
                  </button>
                  <button 
                    onClick={() => { soundManager.playClick(); setSelectedGame('tumbler'); setGameStatus('playing'); }}
                    className="console-opt-btn"
                  >
                    03 // [ TUMBLER CYPHER ] - LOCK CRYPTO COMBINATION
                  </button>
                </div>
                <button onClick={resetGameStates} className="console-quit-btn">
                  [ ABORT HACK ]
                </button>
              </div>
            )}

            {/* 3. Playing View */}
            {gameStatus === 'playing' && (
              <div className="hacker-playing-container">
                <div className="playing-header">
                  <span className="playing-indicator-neon">ACTIVE_BYPASS: {selectedGame?.toUpperCase()}</span>
                  <button onClick={resetGameStates} className="playing-cancel-btn">[ EXIT_PROTOCOL ]</button>
                </div>
                
                <div className="active-game-board">
                  {selectedGame === 'optics' && renderOpticsGame()}
                  {selectedGame === 'flow' && renderFlowGame()}
                  {selectedGame === 'tumbler' && renderTumblerGame()}
                </div>
              </div>
            )}

            {/* 4. Won View */}
            {gameStatus === 'won' && (
              <div className="hacker-victory-container">
                <div className="victory-badge">✓ SYSTEM COMPROMISED</div>
                <div className="victory-desc">HACKER_PASS VALIDATED // 40% SPEED SURCHARGE WAIVED FOR TIMELINE GENERATION</div>
                <button 
                  onClick={() => { soundManager.playClick(); setGameStatus('inactive'); }}
                  className="victory-close-btn"
                >
                  [ CONTINUE CONFIGURATION ]
                </button>
              </div>
            )}
          </div>
        </div>
          
        {/* SVG Cyber-Cable linking simulator to receipt */}
        <svg className="simulator-cable" viewBox="0 0 100 40" preserveAspectRatio="none">
          <path d="M 0 20 L 25 20 L 35 30 L 65 30 L 75 20 L 100 20" className="cable-line" />
          <circle r="3.5" className="cable-pulse" fill="#00FF66">
            <animateMotion 
              path="M 0 20 L 25 20 L 35 30 L 65 30 L 75 20 L 100 20" 
              dur="1.2s" 
              repeatCount="indefinite" 
            />
          </circle>
        </svg>
      </div>

        {/* Right Side: Brutalist Scope Receipt */}
        <div 
          className="builder-receipt-wrapper"
          data-blueprint-info="div.builder-receipt | estimated invoice | mailto generator"
        >
          <div className="scope-receipt">
            {/* Hacker pass stamp when won */}
            {hackerPassActive && (
              <div className="receipt-hacker-stamp">
                HACKER_PASS // UNLOCKED
              </div>
            )}

            <div className="receipt-header">
              <h3>SCOPE RECEIPT</h3>
              <div className="receipt-sub">ADITYA_JHA // PORTFOLIO</div>
            </div>

            <div className="receipt-divider"></div>

            <div className="receipt-row">
              <span className="receipt-label">PROJECT TYPE</span>
              <span className="receipt-value">{calc.typeLabel}</span>
            </div>
            
            <div className="receipt-row">
              <span className="receipt-label">VISUAL COMPLEXITY</span>
              <span className="receipt-value">{calc.motionLabel}</span>
            </div>

            <div className="receipt-row">
              <span className="receipt-label">SOUND SYNTH</span>
              <span className="receipt-value">{calc.soundLabel}</span>
            </div>

            <div className="receipt-row">
              <span className="receipt-label">TIMELINE</span>
              <span className="receipt-value">{calc.timelineLabel}</span>
            </div>

            {hackerPassActive && timelineSpeed === 'express' && (
              <div className="receipt-row hacker-discount-row">
                <span className="receipt-label text-accent">HACKER_PASS WAIVER</span>
                <span className="receipt-value text-accent">-${calc.hackerDiscount.toLocaleString()}</span>
              </div>
            )}

            <div className="receipt-divider"></div>

            <div className="receipt-stack">
              <div className="receipt-label">SUGGESTED ARCHITECTURE</div>
              <div className="receipt-stack-value">{calc.techStack}</div>
            </div>

            <div className="receipt-row">
              <span className="receipt-label">DELIVERY TIME</span>
              <span className="receipt-value">{calc.weeks}</span>
            </div>

            <div className="receipt-divider"></div>

            <div className="receipt-total-row">
              <span className="receipt-total-label">EST VALUE RANGE</span>
              <span className="receipt-total-value">{calc.priceRange}</span>
            </div>

            <div className="receipt-divider double"></div>

            <a
              href={getMailtoUrl()}
              onClick={() => soundManager.playClick()}
              onMouseEnter={() => soundManager.playTick()}
              className="receipt-pitch-btn"
            >
              Pitch Project Scope →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
