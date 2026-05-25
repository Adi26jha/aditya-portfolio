import { useState, useEffect, useRef } from 'react';
import { soundManager } from '../utils/sound';

interface CyberPetProps {
  decompilerActive: boolean;
}

type PetFace = 'idle' | 'grabbed' | 'happy' | 'glitched' | 'surprise' | 'typing';

export const CyberPet = ({ decompilerActive }: CyberPetProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [face, setFace] = useState<PetFace>('idle');
  const [dialogue, setDialogue] = useState('');
  const [visibleDialogue, setVisibleDialogue] = useState('');
  const [showBubble, setShowBubble] = useState(true);

  // Physics refs
  const pos = useRef({ x: 0, y: 0 });
  const vel = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const lastMouse = useRef({ x: 0, y: 0, time: 0 });

  const containerRef = useRef<HTMLDivElement>(null);
  const typewriterTimer = useRef<number | null>(null);
  const idleThoughtTimer = useRef<number | null>(null);
  const blinkTimer = useRef<number | null>(null);
  const isInteracting = useRef(false);

  const ASCII_FACES: Record<PetFace, string[]> = {
    idle: [
      ' [o_o] ',
      ' /|-|\\ ',
      ' /   \\ '
    ],
    grabbed: [
      ' [>_<] ',
      '  ~|~  ',
      '  / \\  '
    ],
    happy: [
      '\\(^o^)/',
      '  |   ',
      '  / \\  '
    ],
    glitched: [
      ' [x_x] ',
      '  ~|~  ',
      '  / \\  '
    ],
    surprise: [
      ' [q_q] ',
      ' /|~~\\ ',
      ' /   \\ '
    ],
    typing: [
      ' [o_o]~',
      ' /|~~\\ ',
      ' /   \\ '
    ]
  };

  const IDLE_THOUGHTS = [
    "I'm DAEMON_v0.9. I run entirely on React and grid cells.",
    "Double click me to hear me beep!",
    "Did you find all 3 security override minigames in the estimator?",
    "Scroll down to customize the global layout gap in the Hack panel.",
    "Drag me around the page! Toss me wherever you want.",
    "I live in the DOM. It's warm here.",
    "Interactive wireframe blueprints reveal the visual structures under the page."
  ];

  // Set default initial position on mount (bottom right of viewport)
  useEffect(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    pos.current = { x: w - 200, y: h - 140 };
    setPosition({ x: pos.current.x, y: pos.current.y });
  }, []);

  // requestAnimationFrame Physics Loop
  useEffect(() => {
    let animationFrameId: number;

    const updatePhysics = () => {
      const minX = 10;
      const maxX = window.innerWidth - 150;
      const minY = 10;
      const maxY = window.innerHeight - 100;

      if (!isDraggingRef.current) {
        // Apply gravity (acceleration downwards)
        vel.current.y += 0.45;

        // Apply friction/air resistance
        vel.current.x *= 0.985;
        vel.current.y *= 0.985;

        // Update positions
        pos.current.x += vel.current.x;
        pos.current.y += vel.current.y;

        // Floor Collision
        if (pos.current.y >= maxY) {
          pos.current.y = maxY;
          
          // Elastic Bounce
          if (Math.abs(vel.current.y) > 2) {
            vel.current.y *= -0.55;
            soundManager.playPetBeep(450 + Math.random() * 80);
          } else {
            vel.current.y = 0;
          }
          vel.current.x *= 0.82; // extra ground friction
        }

        // Ceiling Collision
        if (pos.current.y <= minY) {
          pos.current.y = minY;
          vel.current.y *= -0.55;
        }

        // Left Wall Collision
        if (pos.current.x <= minX) {
          pos.current.x = minX;
          vel.current.x *= -0.55;
          soundManager.playPetBeep(550);
        }

        // Right Wall Collision
        if (pos.current.x >= maxX) {
          pos.current.x = maxX;
          vel.current.x *= -0.55;
          soundManager.playPetBeep(550);
        }

        setPosition({ x: Math.round(pos.current.x), y: Math.round(pos.current.y) });
      }

      animationFrameId = requestAnimationFrame(updatePhysics);
    };

    animationFrameId = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // Scroll Hop Logic
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let scrollTimeout: number;

    const handleScroll = () => {
      if (isDraggingRef.current) return;
      const currentScrollY = window.scrollY;
      const delta = Math.abs(currentScrollY - lastScrollY);
      lastScrollY = currentScrollY;

      const maxY = window.innerHeight - 100;

      // If we scroll quickly and the pet is resting, make it hop!
      if (delta > 2 && pos.current.y >= maxY - 5) {
        setFace('grabbed');
        vel.current.y = -Math.min(delta * 0.45, 12); // vertical jump velocity
        vel.current.x = (Math.random() - 0.5) * 6; // random side drift
        soundManager.playPetBeep(800 + Math.random() * 150);

        // Reset face after landing/settling
        window.clearTimeout(scrollTimeout);
        scrollTimeout = window.setTimeout(() => {
          setFace('idle');
        }, 800);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.clearTimeout(scrollTimeout);
    };
  }, []);

  // Global hover scanner
  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const projectCard = target.closest('.project-card-container, .project-card');
      const controlBtn = target.closest('.control-btn');
      const inviteBtn = target.closest('.hacker-invite-btn');
      const pitchBtn = target.closest('.receipt-pitch-btn');
      const decompiler = target.closest('.decompiler-drawer, .decompiler-trigger');
      const soundBtn = target.closest('.toolbar-btn');
      const magneticChar = target.closest('.magnetic-char, .hero-display-line, .magnetic-word');
      const receiptHackerStamp = target.closest('.receipt-hacker-stamp, .hacker-discount-row');

      if (receiptHackerStamp) {
        triggerDialogue("Hacker Pass validated! Express delivery surcharge has been bypassed.", 'happy');
      } else if (inviteBtn) {
        triggerDialogue("Bypass protocol found. Initiate the security override for a discount!", 'surprise');
      } else if (pitchBtn) {
        triggerDialogue("Ready to launch? Tap here to send your custom scope pitch!", 'happy');
      } else if (projectCard) {
        triggerDialogue("This layout features custom 3D tilts. Hover it to see the exploded wireframe blueprints!", 'surprise');
      } else if (decompiler) {
        triggerDialogue("Whoa! Accessing raw document variables. Don't break my accent hue!", 'glitched');
      } else if (controlBtn) {
        triggerDialogue("Estimator controls. Tweak the scope. Bypassing the firewall is better though...", 'idle');
      } else if (soundBtn) {
        triggerDialogue("Sound toggle. You can tune my vocal beep pitch in the Decompiler panel!", 'idle');
      } else if (magneticChar) {
        triggerDialogue("Hey! Stop tickling the letters. You're stretching them!", 'grabbed');
      }
    };

    window.addEventListener('mouseover', handleMouseOver);
    return () => window.removeEventListener('mouseover', handleMouseOver);
  }, []);

  // Sync glitched face state with decompiler drawer active
  useEffect(() => {
    if (decompilerActive) {
      setFace('glitched');
      triggerDialogue("DECOMPILER ONLINE // SYSTEM CONSTANTS MODIFIABLE", 'glitched');
    } else {
      setFace('idle');
    }
  }, [decompilerActive]);

  // Trigger dialogue helper with typewriter resets
  const triggerDialogue = (text: string, newFace: PetFace = 'idle') => {
    if (dialogue === text) return; // Skip if same text
    isInteracting.current = true;
    setFace(newFace);
    setDialogue(text);
    setShowBubble(true);

    // Reset idle timers
    if (idleThoughtTimer.current) window.clearTimeout(idleThoughtTimer.current);
    idleThoughtTimer.current = window.setTimeout(() => {
      isInteracting.current = false;
      triggerRandomThought();
    }, 18000);
  };

  // Random idle thought loop
  const triggerRandomThought = () => {
    if (isDragging || isInteracting.current || decompilerActive) return;
    const randomIdx = Math.floor(Math.random() * IDLE_THOUGHTS.length);
    setFace('idle');
    setDialogue(IDLE_THOUGHTS[randomIdx]);
    setShowBubble(true);

    // Schedule next
    if (idleThoughtTimer.current) window.clearTimeout(idleThoughtTimer.current);
    idleThoughtTimer.current = window.setTimeout(triggerRandomThought, 20000);
  };

  // Typewriter effect on dialogue change
  useEffect(() => {
    let active = true;
    setVisibleDialogue('');
    
    if (typewriterTimer.current) {
      window.clearTimeout(typewriterTimer.current);
    }
    
    let index = 0;
    let accumulated = '';
    
    const type = () => {
      if (!active) return;
      if (index < dialogue.length) {
        accumulated += dialogue.charAt(index);
        setVisibleDialogue(accumulated);
        
        // Chirp voice synthesizer (every 4 characters, slightly pitch varied)
        if (index % 4 === 0) {
          const baseFreq = face === 'glitched' ? 400 : face === 'surprise' ? 1000 : 750;
          const randomPitchOffset = Math.random() * 150 - 75;
          soundManager.playPetBeep(baseFreq + randomPitchOffset);
        }
        
        index++;
        typewriterTimer.current = window.setTimeout(type, 25);
      }
    };
    
    if (dialogue) {
      type();
    }

    return () => {
      active = false;
      if (typewriterTimer.current) {
        window.clearTimeout(typewriterTimer.current);
      }
    };
  }, [dialogue]);

  // Idle blinking timer
  useEffect(() => {
    const blink = () => {
      if (face === 'idle') {
        setFace('typing'); // Quick squint/shift
        setTimeout(() => setFace('idle'), 300);
      }
      const nextBlink = Math.random() * 4000 + 3000;
      blinkTimer.current = window.setTimeout(blink, nextBlink);
    };

    triggerRandomThought(); // Initialize first thought
    blink();

    return () => {
      if (typewriterTimer.current) window.clearTimeout(typewriterTimer.current);
      if (idleThoughtTimer.current) window.clearTimeout(idleThoughtTimer.current);
      if (blinkTimer.current) window.clearTimeout(blinkTimer.current);
    };
  }, []);

  // Draggable Physics Grab
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    isDraggingRef.current = true;
    setFace('grabbed');
    
    dragStart.current = {
      x: e.clientX - pos.current.x,
      y: e.clientY - pos.current.y
    };

    lastMouse.current = {
      x: e.clientX,
      y: e.clientY,
      time: Date.now()
    };
    
    // Clear velocity
    vel.current = { x: 0, y: 0 };
    
    soundManager.playPetBeep(900);
    e.preventDefault();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      
      const rawX = e.clientX - dragStart.current.x;
      const rawY = e.clientY - dragStart.current.y;
      
      const maxX = window.innerWidth - 150;
      const maxY = window.innerHeight - 100;
      
      pos.current.x = Math.max(10, Math.min(rawX, maxX));
      pos.current.y = Math.max(10, Math.min(rawY, maxY));
      
      // Calculate drag fling velocity
      const now = Date.now();
      const dt = now - lastMouse.current.time;
      if (dt > 0) {
        vel.current.x = (e.clientX - lastMouse.current.x) / dt * 16;
        vel.current.y = (e.clientY - lastMouse.current.y) / dt * 16;
      }
      
      lastMouse.current = {
        x: e.clientX,
        y: e.clientY,
        time: now
      };
      
      setPosition({ x: Math.round(pos.current.x), y: Math.round(pos.current.y) });
    };
    
    const handleMouseUp = () => {
      if (isDraggingRef.current) {
        setIsDragging(false);
        isDraggingRef.current = false;
        setFace('idle');
        soundManager.playPetBeep(650);
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  // Double Click happy sequence
  const handleDoubleClick = () => {
    setFace('happy');
    triggerDialogue("BEEP BOOP! You found my secret frequency!", 'happy');
    
    soundManager.playPetBeep(600);
    setTimeout(() => soundManager.playPetBeep(800), 60);
    setTimeout(() => soundManager.playPetBeep(1000), 120);
    setTimeout(() => soundManager.playPetBeep(1200), 180);
  };

  const isLeft = position.x < 280;
  const isTop = position.y < 200;
  const activeFaceFrame = ASCII_FACES[face] || ASCII_FACES.idle;

  return (
    <div 
      ref={containerRef}
      className={`cyber-pet-container ${isDragging ? 'dragging' : ''}`}
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
      onDoubleClick={handleDoubleClick}
      onMouseDown={handleMouseDown}
    >
      {/* Speech Bubble */}
      {showBubble && visibleDialogue && (
        <div className={`cyber-pet-bubble ${isLeft ? 'align-left' : 'align-right'} ${isTop ? 'align-top' : 'align-bottom'}`}>
          <button className="bubble-close" onClick={() => setShowBubble(false)}>×</button>
          <div className="bubble-content">{visibleDialogue}</div>
          <div className="bubble-arrow"></div>
        </div>
      )}

      {/* Borderless ASCII Sprite */}
      <pre className="cyber-pet-ascii">
        {activeFaceFrame.join('\n')}
      </pre>
    </div>
  );
};
