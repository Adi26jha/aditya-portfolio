import React from 'react';
import { soundManager } from '../utils/sound';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      id="contact" 
      className="contact-layout"
      data-blueprint-info="footer#contact | flex: column | padding: 8rem 5vw 4rem"
    >
      <div data-blueprint-info="div.contact-cta | font: Bebas Neue & JetBrains Mono">
        <div className="contact-pre mono-label">Got a project?</div>
        <a 
          href="mailto:hello@aditya.work" 
          onClick={() => soundManager.playClick()}
          onMouseEnter={() => soundManager.playTick()}
          className="contact-email-link display-title"
          data-blueprint-info="a.email-text | size: 10vw | accent color"
        >
          Let's talk.
        </a>
        <div style={{ marginTop: '2rem' }}>
          <a 
            href="mailto:hello@aditya.work" 
            onClick={() => soundManager.playClick()}
            onMouseEnter={() => soundManager.playTick()}
            className="contact-email-link" 
            style={{ fontSize: '2.5rem', fontFamily: 'var(--mono)', textTransform: 'lowercase' }}
            data-blueprint-info="a.email-address | size: 2.5rem | mono"
          >
            hello@aditya.work
          </a>
        </div>
      </div>

      <div className="footer-nav" data-blueprint-info="div.footer-nav | flex: row space-between | border-top: 1px">
        <div className="footer-meta" data-blueprint-info="div.footer-meta | size: 0.9rem | opacity: 0.5">
          <div>© {currentYear} Aditya Jha.</div>
          <div style={{ marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Built by the person who built this.
          </div>
        </div>

        <div className="footer-links" data-blueprint-info="div.footer-links | flex: row | gap: 2rem">
          <a 
            href="https://linkedin.com/" 
            target="_blank" 
            rel="noopener noreferrer" 
            onClick={() => soundManager.playClick()}
            onMouseEnter={() => soundManager.playTick()}
            className="footer-social-link"
            data-blueprint-info="a.social-link | font: JetBrains Mono"
          >
            LinkedIn ↗
          </a>
          <a 
            href="https://github.com/" 
            target="_blank" 
            rel="noopener noreferrer" 
            onClick={() => soundManager.playClick()}
            onMouseEnter={() => soundManager.playTick()}
            className="footer-social-link"
            data-blueprint-info="a.social-link | font: JetBrains Mono"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </footer>
  );
};

