import React, { useRef, useEffect } from 'react';

interface MagneticTextProps {
  text: string;
  isLoaded: boolean;
  className?: string;
}

export const MagneticText: React.FC<MagneticTextProps> = ({ text, isLoaded, className }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoaded) return;

    const container = containerRef.current;
    if (!container) return;

    const chars = container.querySelectorAll('.magnetic-char');
    if (chars.length === 0) return;

    const handleMouseMove = (e: MouseEvent) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      chars.forEach((charNode: any) => {
        const rect = charNode.getBoundingClientRect();
        // Calculate center coordinate of the individual letter
        const charCenterX = rect.left + rect.width / 2;
        const charCenterY = rect.top + rect.height / 2;

        const dx = mouseX - charCenterX;
        const dy = mouseY - charCenterY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Interactive threshold
        const threshold = 180;

        if (distance < threshold) {
          // Factor ranges from 0 (at threshold) to 1 (directly over character)
          const factor = (threshold - distance) / threshold;

          // Pull vector: shift characters slightly towards the mouse
          const pullX = dx * factor * 0.16;
          const pullY = dy * factor * 0.16;

          // Fluid stretching calculations (vertical stretch, horizontal squish)
          const scaleY = 1 + factor * 0.45; 
          const scaleX = 1 - factor * 0.18;

          // Apply accelerated transforms
          charNode.style.transform = `translate3d(${pullX}px, ${pullY}px, 0) scale(${scaleX}, ${scaleY})`;
          charNode.style.color = 'var(--accent)';
          charNode.style.textShadow = '0 0 15px rgba(202, 255, 0, 0.5)';
        } else {
          // Reset when cursor leaves threshold
          charNode.style.transform = 'translate3d(0, 0, 0) scale(1, 1)';
          charNode.style.color = '';
          charNode.style.textShadow = '';
        }
      });
    };

    const handleMouseLeave = () => {
      chars.forEach((charNode: any) => {
        charNode.style.transform = 'translate3d(0, 0, 0) scale(1, 1)';
        charNode.style.color = '';
        charNode.style.textShadow = '';
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isLoaded, text]);

  // Split word strings into letters
  const renderCharacters = (word: string, wordIndex: number) => {
    return (
      <span key={wordIndex} className="magnetic-word" style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
        {word.split('').map((char, charIndex) => (
          <span
            key={charIndex}
            className="magnetic-char"
            style={{
              display: 'inline-block',
              transformOrigin: 'center center',
              // Smooth transition back to default when mouse pulls away
              transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), color 0.4s ease, text-shadow 0.4s ease',
            }}
          >
            {char}
          </span>
        ))}
        {/* Render trailing word space */}
        <span>&nbsp;</span>
      </span>
    );
  };

  return (
    <div ref={containerRef} className={className} style={{ display: 'inline-block', width: '100%' }}>
      {text.split(' ').map((word, index) => renderCharacters(word, index))}
    </div>
  );
};
