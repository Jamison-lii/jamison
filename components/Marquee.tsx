
import React from 'react';

const Marquee: React.FC = () => {
  const items = ['MOTION LANGUAGE', 'GEMINI ENGINE', 'KINETIC TYPE', 'MOTION LANGUAGE', 'GEMINI ENGINE', 'KINETIC TYPE'];
  
  return (
    <section className="py-20 bg-[var(--bg-color)] border-t border-[var(--border-color)] border-b relative transition-colors duration-500">
      <div className="section-label">[ 06. INFINITE SCROLL ]</div>
      <div className="marquee-container overflow-hidden hoverable">
        <div className="marquee-track">
          {items.map((item, idx) => (
            <span key={idx} className="marquee-item">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Marquee;
