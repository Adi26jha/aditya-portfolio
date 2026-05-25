import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [hoverType, setHoverType] = useState<'normal' | 'link' | 'project'>('normal');

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // Track real mouse position
    const mouse = { x: 0, y: 0 };
    // Track cursor interpolated position
    const pos = { x: 0, y: 0 };
    // Damping factor (speed of follow, lower is smoother/slower)
    const ratio = 0.15;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('mousemove', onMouseMove);

    // Dynamic hover detection using event delegation
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Check for project card hover
      const projectCard = target.closest('[data-hover-project]');
      if (projectCard) {
        setHoverType('project');
        return;
      }

      // Check for links, buttons, and interactive components
      const interactive = target.closest('a, button, [role="button"], .hero-scroll-btn, input, textarea');
      if (interactive) {
        setHoverType('link');
        return;
      }

      setHoverType('normal');
    };

    window.addEventListener('mouseover', onMouseOver);

    // High performance animation loop for smooth damping
    let animationFrameId: number;
    const updatePosition = () => {
      pos.x += (mouse.x - pos.x) * ratio;
      pos.y += (mouse.y - pos.y) * ratio;

      if (cursor) {
        cursor.style.left = `${pos.x}px`;
        cursor.style.top = `${pos.y}px`;
      }
      animationFrameId = requestAnimationFrame(updatePosition);
    };

    animationFrameId = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const cursorClass = `custom-cursor ${
    hoverType === 'link' ? 'hover-link' : hoverType === 'project' ? 'hover-project' : ''
  }`;

  return (
    <div ref={cursorRef} className={cursorClass}>
      {hoverType === 'project' && <span>VIEW</span>}
    </div>
  );
};
