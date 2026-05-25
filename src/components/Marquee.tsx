import React from 'react';

export const Marquee: React.FC = () => {
  const text = "PRODUCT MANAGEMENT · WEBSITE DESIGN · BRAND BUILDS · STRATEGY · UX · SHIPPED WORK · ";
  
  // Combine multiple strings to ensure it fills the viewport and scrolls seamlessly
  const repeatedText = `${text} ${text} ${text} ${text} `;

  return (
    <div className="marquee-wrapper" aria-hidden="true">
      <div className="marquee-content">
        <span>{repeatedText}</span>
        <span>{repeatedText}</span>
      </div>
    </div>
  );
};
