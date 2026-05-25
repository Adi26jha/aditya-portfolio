import React from 'react';
import { soundManager } from '../utils/sound';

export const Services: React.FC = () => {
  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="services" 
      className="section-container"
      data-blueprint-info="section#services | padding: 6rem 5vw | border-bottom: 2px"
    >
      <div className="services-layout" data-blueprint-info="div.services-layout | grid: 1fr | gap: 4rem">
        <div>
          <span className="mono-label">Capabilities</span>
          <h2 
            className="services-title display-title" 
            style={{ marginTop: '1rem' }}
            data-blueprint-info="h2 | font: Bebas Neue | size: 5vw"
          >
            What I build
          </h2>
        </div>

        <div className="services-manifesto" data-blueprint-info="div.services-manifesto | flex: column | gap: 2rem">
          <div 
            className="manifesto-item"
            onMouseEnter={() => soundManager.playTick()}
            data-blueprint-info="item | border-left: 8px neon | font: Bebas Neue | size: 6vw"
          >
            Websites that benchmark.
          </div>
          <div 
            className="manifesto-item"
            onMouseEnter={() => soundManager.playTick()}
            data-blueprint-info="item | border-left: 8px neon | font: Bebas Neue | size: 6vw"
          >
            Brands that convert.
          </div>
          <div 
            className="manifesto-item"
            onMouseEnter={() => soundManager.playTick()}
            data-blueprint-info="item | border-left: 8px neon | font: Bebas Neue | size: 6vw"
          >
            Products that ship.
          </div>
        </div>

        <div className="services-cta-wrap" data-blueprint-info="div.services-cta-wrap | margin-top: 3rem">
          <a
            href="#contact"
            onClick={(e) => {
              soundManager.playClick();
              handleScrollToContact(e);
            }}
            onMouseEnter={() => soundManager.playTick()}
            className="services-cta"
            data-blueprint-info="a.services-cta | border-bottom: 2px | font: JetBrains Mono | size: 1.5rem"
          >
            Let's build yours →
          </a>
        </div>
      </div>
    </section>
  );
};

