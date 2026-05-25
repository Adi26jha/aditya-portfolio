import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const textElement = textRef.current;
    const container = containerRef.current;
    if (!textElement || !container) return;

    // Split text into individual characters for animation
    const text = textElement.textContent || '';
    textElement.innerHTML = '';
    
    text.split('').forEach(char => {
      const span = document.createElement('span');
      // Maintain space character sizing
      if (char === ' ') {
        span.innerHTML = '&nbsp;';
      } else {
        span.textContent = char;
      }
      span.style.opacity = '0';
      span.style.transform = 'translate3d(0, 50px, 0)';
      span.style.display = 'inline-block';
      textElement.appendChild(span);
    });

    const spans = textElement.querySelectorAll('span');

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      }
    });

    // 1. Staggered fade and slide up of characters
    tl.to(spans, {
      opacity: 1,
      y: 0,
      stagger: 0.03,
      duration: 0.45,
      ease: 'power3.out'
    });

    // 2. Short pause while fully visible (benchmark look)
    tl.to({}, { duration: 0.2 });

    // 3. Brutalist slide-up reveal of the main site content
    tl.to(container, {
      yPercent: -100,
      duration: 0.6,
      ease: 'power4.inOut'
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div ref={containerRef} className="loader-container">
      <h1 ref={textRef} className="loader-title">
        ADITYA JHA
      </h1>
    </div>
  );
};
