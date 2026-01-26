
import React from 'react';

const Marquee: React.FC = () => {
  const items = ['LANDMARK', 'JARA', 'TECHCHANTIER', 'BRASSERIES', 'LANDMARK', 'JARA'];
  
  return (
    <section className="py-20 bg-[var(--bg-color)] border-t border-[var(--border-color)] border-b relative transition-colors duration-500">
      <div className="section-label">[ 06. INFINITE SCROLL ][Some places I have worked]</div>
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
