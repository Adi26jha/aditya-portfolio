import React, { useRef } from 'react';
import { soundManager } from '../utils/sound';

interface Project {
  id: string;
  num: string;
  name: string;
  description: string;
  tag: string;
  url: string;
}

const projectsData: Project[] = [
  {
    id: 'social-uplift',
    num: '01',
    name: 'Social Uplift',
    description: 'A full website build for a social media marketing agency. Scope, design, and delivery — end to end.',
    tag: 'Website Build',
    url: 'https://socialuplift.in/',
  },
  {
    id: 'bluva',
    num: '02',
    name: 'BLUVA',
    description: 'Premium bottled water brand website. Built with immersive scroll, Three.js 3D, and GSAP animations to position a product at the luxury tier.',
    tag: 'Brand Website · 3D + Motion',
    url: 'https://bluva.net/',
  },
  {
    id: 'hipsters-cafe',
    num: '03',
    name: 'Hipsters Cafe',
    description: 'Cafe brand website currently in progress. Warm editorial aesthetic meets conversion-focused layout.',
    tag: 'In Progress · Hospitality',
    url: 'https://hipster-cafe.netlify.app/',
  },
];

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const humInstanceRef = useRef<{ stop: () => void } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate mouse position relative to center of card
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const deltaX = x - centerX;
    const deltaY = y - centerY;

    // Tilt factor
    const tiltX = (deltaY / centerY) * -6; // Max 6deg rotateX
    const tiltY = (deltaX / centerX) * 6;  // Max 6deg rotateY

    card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.01, 1.01, 1.01)`;
  };

  const handleMouseEnter = () => {
    soundManager.playTick();
    humInstanceRef.current = soundManager.startHum();
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    }
    if (humInstanceRef.current) {
      humInstanceRef.current.stop();
      humInstanceRef.current = null;
    }
  };

  return (
    <div className="project-card-container">
      <div
        ref={cardRef}
        className="project-card"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        data-hover-project="true"
        style={{ transition: 'transform 0.1s ease-out, border-color 0.3s ease, box-shadow 0.3s ease' }}
        data-blueprint-info={`project-card: ${project.id} | grid: 80px 1fr auto | tilt-3d`}
      >
        <div className="project-num" data-blueprint-info="num | size: 4rem | line-height: 1">{project.num}</div>
        
        <div className="project-info">
          <div className="project-tags">
            <span 
              className="project-tag mono-label" 
              style={{ color: 'var(--text)' }}
              data-blueprint-info="tag | border: 1px solid"
            >
              {project.tag}
            </span>
          </div>
          <h3 className="project-name display-title" data-blueprint-info="h3 | font: Bebas Neue | size: 4rem">{project.name}</h3>
          <p className="project-desc">{project.description}</p>
        </div>

        {/* 3D X-Ray wireframe viewport */}
        <div className="project-xray-container" data-blueprint-info="x-ray-view | isometric 3d parallax">
          <div className="xray-scene">
            {/* Layer 1: Base (Database/Architecture) */}
            <div className="xray-layer xray-layer-base">
              <div className="xray-grid-dots"></div>
              <div className="xray-schema-wrapper">
                {project.id === 'social-uplift' && (
                  <>
                    <div className="schema-node">API::CONNECT</div>
                    <div className="schema-node">DB::FEEDS</div>
                    <div className="schema-line"></div>
                  </>
                )}
                {project.id === 'bluva' && (
                  <>
                    <div className="schema-node">GL::RENDERER</div>
                    <div className="schema-node">SHADER::VEX</div>
                    <div className="schema-line"></div>
                  </>
                )}
                {project.id === 'hipsters-cafe' && (
                  <>
                    <div className="schema-node">CMS::WP_API</div>
                    <div className="schema-node">QUERY::RESV</div>
                    <div className="schema-line"></div>
                  </>
                )}
              </div>
            </div>

            {/* Layer 2: Middle (UI Layout Grid Wireframe) */}
            <div className="xray-layer xray-layer-middle">
              <div className="xray-wireframe-browser">
                <div className="browser-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <div className="browser-view">
                  {project.id === 'social-uplift' && (
                    <div className="wf-social-feed">
                      <div className="wf-post-card"></div>
                      <div className="wf-post-card"></div>
                      <div className="wf-post-card"></div>
                    </div>
                  )}
                  {project.id === 'bluva' && (
                    <div className="wf-bluva-bottle">
                      <div className="wf-cylinder"></div>
                    </div>
                  )}
                  {project.id === 'hipsters-cafe' && (
                    <div className="wf-cafe-layout">
                      <div className="wf-split-header"></div>
                      <div className="wf-content-box"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Layer 3: Top (Performance Diagnostics Spec) */}
            <div className="xray-layer xray-layer-top">
              <div className="xray-target-reticles">
                <span className="reticle top-left">+</span>
                <span className="reticle top-right">+</span>
                <span className="reticle bottom-left">+</span>
                <span className="reticle bottom-right">+</span>
              </div>
              <div className="xray-diag-stats">
                <div className="diag-row">
                  <span className="diag-lbl">LOAD:</span>
                  <span className="diag-val">{project.id === 'social-uplift' ? '0.38s' : project.id === 'bluva' ? '0.62s' : '0.45s'}</span>
                </div>
                <div className="diag-row">
                  <span className="diag-lbl">SEO:</span>
                  <span className="diag-val">100%</span>
                </div>
                <div className="diag-row">
                  <span className="diag-lbl">ENGINE:</span>
                  <span className="diag-val">{project.id === 'bluva' ? '3D_GL' : 'VITE'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playClick()}
            onMouseEnter={() => soundManager.playTick()}
            className="project-link-btn"
            data-blueprint-info="btn | padding: 1rem 2rem"
          >
            Visit site →
          </a>
        </div>
      </div>
    </div>
  );
};

export const Projects: React.FC = () => {
  return (
    <section 
      id="projects" 
      className="section-container"
      data-blueprint-info="section#projects | padding: 6rem 5vw | border-bottom: 2px"
    >
      <div className="projects-header">
        <span className="mono-label">Selected Work</span>
        <h2 
          className="projects-title display-title" 
          style={{ marginTop: '1rem' }}
          data-blueprint-info="h2 | font: Bebas Neue | size: 7vw"
        >
          SHIPPED BENCHMARKS
        </h2>
      </div>

      <div className="projects-list" data-blueprint-info="div.projects-list | flex: column | gap: 6rem">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};
