import React from 'react';

export const About: React.FC = () => {
  return (
    <section 
      id="about" 
      className="section-container"
      data-blueprint-info="section#about | padding: 6rem 5vw | border-bottom: 2px"
    >
      <div className="about-layout" data-blueprint-info="div.about-layout | grid: 1.2fr 0.8fr | gap: 5vw | align-items: center">
        <div 
          className="about-left"
          data-blueprint-info="about-left | font: Bebas Neue | size: 3.5rem | border-right: 2px"
        >
          "I work at the intersection of product thinking and web craft. I don't just design — I figure out what to build, then build it."
        </div>
        
        <div className="about-right" data-blueprint-info="about-right | flex: column | gap: 1.5rem | font: JetBrains Mono">
          <span className="mono-label">About me</span>
          <p>
            Final year Computer Science student. Product Manager intern at a B2B SaaS company. Freelance website builder for brands that want to stand out and benchmark.
          </p>
          <p>
            Based in <strong>Delhi NCR, India</strong>, working with clients globally.
          </p>
        </div>
      </div>
    </section>
  );
};
