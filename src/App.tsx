import { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import Components
import { Loader } from './components/Loader';
import { NoiseOverlay } from './components/NoiseOverlay';
import { CustomCursor } from './components/CustomCursor';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { About } from './components/About';
import { ScopeBuilder } from './components/ScopeBuilder';
import { Decompiler } from './components/Decompiler';
import { Footer } from './components/Footer';
import { CyberPet } from './components/CyberPet';

// Import Sound Manager
import { soundManager } from './utils/sound';

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loading, setLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [blueprintActive, setBlueprintActive] = useState(false);
  const [decompilerActive, setDecompilerActive] = useState(false);

  // Sync mute state with soundManager
  useEffect(() => {
    soundManager.setMute(isMuted);
  }, [isMuted]);

  // Sync blueprint state with body class
  useEffect(() => {
    if (blueprintActive) {
      document.body.classList.add('blueprint-active');
    } else {
      document.body.classList.remove('blueprint-active');
    }
  }, [blueprintActive]);

  useEffect(() => {
    if (loading) return;

    // Initialize ScrollTrigger reveals for sections
    const sections = gsap.utils.toArray('.section-container');
    
    sections.forEach((section: any) => {
      const heading = section.querySelector('.display-title');
      const label = section.querySelector('.mono-label');
      
      // Items inside sections to stagger-in
      const items = section.querySelectorAll(
        '.project-card-container, .manifesto-item, .about-left, .about-right, .services-cta-wrap, .control-group, .builder-simulator, .builder-receipt-wrapper'
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      if (label) {
        tl.fromTo(
          label,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
        );
      }

      if (heading) {
        tl.fromTo(
          heading,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          label ? '-=0.3' : '0'
        );
      }

      if (items.length > 0) {
        tl.fromTo(
          items,
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' },
          '-=0.4'
        );
      }
    });

    return () => {
      // Clean up GSAP instances when component is unmounted
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [loading]);

  const handleLoaderComplete = () => {
    setLoading(false);
    // Play static burst upon entrance reveal
    soundManager.playStaticBurst();
  };

  return (
    <>
      <NoiseOverlay />
      <CustomCursor />
      
      {/* 12-Column Blueprint Grid Overlay */}
      <div className="blueprint-grid-overlay">
        {[...Array(12)].map((_, i) => (
          <span key={i} />
        ))}
      </div>

      {/* Retro Decompiler Overrides Drawer */}
      <Decompiler active={decompilerActive} onClose={() => setDecompilerActive(false)} />

      {/* Control Toolbar */}
      <div className="toolbar-container">
        <button 
          className={`toolbar-btn ${!isMuted ? 'active' : ''}`}
          onClick={() => {
            const nextMute = !isMuted;
            setIsMuted(nextMute);
            soundManager.setMute(nextMute);
            if (!nextMute) {
              soundManager.playClick();
            }
          }}
          onMouseEnter={() => soundManager.playTick()}
        >
          {isMuted ? 'Sound: Off' : 'Sound: On'}
        </button>
        
        <button
          className={`toolbar-btn ${blueprintActive ? 'active' : ''}`}
          onClick={() => {
            const nextBlueprint = !blueprintActive;
            setBlueprintActive(nextBlueprint);
            soundManager.playClick();
          }}
          onMouseEnter={() => soundManager.playTick()}
        >
          {blueprintActive ? 'Blueprint: On' : 'Blueprint: Off'}
        </button>

        <button
          className={`toolbar-btn ${decompilerActive ? 'active' : ''}`}
          onClick={() => {
            setDecompilerActive(!decompilerActive);
            soundManager.playClick();
          }}
          onMouseEnter={() => soundManager.playTick()}
        >
          {decompilerActive ? 'Decompiler: Close' : 'Decompiler: Hack'}
        </button>
      </div>
      
      {loading ? (
        <Loader onComplete={handleLoaderComplete} />
      ) : (
        <main className="main-content-flow">
          {/* 1. HERO */}
          <Hero isLoaded={!loading} />

          {/* 2. TICKER / MARQUEE STRIP */}
          <Marquee />

          {/* 3. PROJECTS */}
          <Projects />

          {/* 4. SERVICES SECTION */}
          <Services />

          {/* 5. ABOUT STRIP */}
          <About />

          {/* 6. DYNAMIC SCOPE BUILDER */}
          <ScopeBuilder />

          {/* 7. CONTACT / FOOTER */}
          <Footer />
        </main>
      )}

      {!loading && <CyberPet decompilerActive={decompilerActive} />}
    </>
  );
}

export default App;

