import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { soundManager } from '../utils/sound';
import { MagneticText } from './MagneticText';

interface HeroProps {
  isLoaded: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isLoaded }) => {
  const headlineRef1 = useRef<HTMLDivElement>(null);
  const headlineRef2 = useRef<HTMLDivElement>(null);
  const sublineRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isLoaded) return;

    const h1 = headlineRef1.current;
    const h2 = headlineRef2.current;
    const sub = sublineRef.current;
    const btn = btnRef.current;

    if (!h1 || !h2 || !sub || !btn) return;

    // Grab all synthesized characters from MagneticText components
    const chars1 = h1.querySelectorAll('.magnetic-char');
    const chars2 = h2.querySelectorAll('.magnetic-char');

    const tl = gsap.timeline({ 
      delay: 0.2,
      onComplete: () => {
        h1.style.overflow = 'visible';
        h2.style.overflow = 'visible';
      }
    });

    // Set initial entrance values
    gsap.set([chars1, chars2], { 
      y: '100%', 
      opacity: 0,
    });

    // Stagger letters up
    tl.to(chars1, {
      y: '0%',
      opacity: 1,
      duration: 0.7,
      stagger: 0.015,
      ease: 'power3.out'
    });

    tl.to(chars2, {
      y: '0%',
      opacity: 1,
      duration: 0.7,
      stagger: 0.015,
      ease: 'power3.out'
    }, '-=0.45');

    // Fade in subline & CTA button
    tl.fromTo([sub, btn], 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15 },
      '-=0.3'
    );

    return () => {
      tl.kill();
    };
  }, [isLoaded]);

  const handleScrollToProjects = () => {
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-wrapper" data-blueprint-info="section.hero | min-height: 100vh | pad: 8vh 5vw 4vh">
      <div>
        <div 
          ref={sublineRef} 
          className="mono-label" 
          style={{ opacity: 0 }}
          data-blueprint-info="label | font: JetBrains Mono | size: 0.85rem"
        >
          Aditya Jha — Product Manager & Website Builder<span className="cursor-blink" />
        </div>
        
        <h1 
          className="hero-heading display-title" 
          style={{ overflow: 'hidden' }}
          data-blueprint-info="h1.display-title | font: Bebas Neue | size: 8.5vw"
        >
          <div ref={headlineRef1} style={{ marginBottom: '1rem', overflow: 'hidden' }}>
            <MagneticText 
              text="Your next website shouldn't look like everyone else's." 
              isLoaded={isLoaded} 
            />
          </div>
          <div ref={headlineRef2} style={{ color: 'var(--accent)', overflow: 'hidden' }}>
            <MagneticText 
              text="Mine don't." 
              isLoaded={isLoaded} 
            />
          </div>
        </h1>
      </div>

      <div className="hero-footer" data-blueprint-info="div.hero-footer | border-top: 1px | flex: row space-between">
        <div className="hero-subtitle" data-blueprint-info="div.hero-subtitle | max-w: 400px | line-height: 1.5">
          I craft digital products and brutalist web experiences that make clients stand out and convert. Raw aesthetic meets strategic execution.
        </div>
        <button 
          ref={btnRef}
          onClick={() => {
            soundManager.playClick();
            handleScrollToProjects();
          }} 
          onMouseEnter={() => soundManager.playTick()}
          className="hero-scroll-btn"
          style={{ opacity: 0 }}
          data-blueprint-info="button.scroll-btn | pad: 1rem 2rem | transition: 0.3s"
        >
          See the work ↓
        </button>
      </div>
    </section>
  );
};
