
import React, { useEffect, useRef } from 'react';

const trailImagesData = [
  'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=200',
  'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=200',
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200'
];

interface MagneticPhysicsProps {
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
}

const MagneticPhysics: React.FC<MagneticPhysicsProps> = ({ mousePos }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trailContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleTrail = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('.magnetic-wrap')) {
        if (Math.random() < 0.15) {
          const img = document.createElement('img');
          img.src = trailImagesData[Math.floor(Math.random() * trailImagesData.length)];
          img.className = 'trail-img';
          img.style.left = e.clientX + 'px';
          img.style.top = e.clientY + 'px';
          img.style.setProperty('--r', (Math.random() * 30 - 15) + 'deg');
          document.body.appendChild(img);
          setTimeout(() => img.remove(), 600);
        }
      }
    };

    window.addEventListener('mousemove', handleTrail);
    return () => window.removeEventListener('mousemove', handleTrail);
  }, []);

  const MagneticButton: React.FC<{ label: string }> = ({ label }) => {
    const wrapRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const onMove = (e: React.MouseEvent) => {
      if (!wrapRef.current || !contentRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.8;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.8;
      contentRef.current.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
    };

    const onLeave = () => {
      if (contentRef.current) {
        contentRef.current.style.transform = 'translate(0,0) scale(1)';
      }
    };

    return (
      <div ref={wrapRef} onMouseMove={onMove} onMouseLeave={onLeave} className="magnetic-wrap hoverable">
        <div ref={contentRef} className="magnetic-content w-40 h-40 md:w-56 md:h-56 rounded-full border border-[var(--border-color)] flex items-center justify-center bg-[var(--glass-bg)] backdrop-blur-sm group hover:bg-[var(--text-main)] hover:text-[var(--bg-color)] hover:scale-110 transition-all duration-300">
          <span className="text-sm font-semibold tracking-widest text-[var(--text-main)] group-hover:text-[var(--bg-color)]">
            {label}
          </span>
        </div>
      </div>
    );
  };

  return (
    <section id="magnetic-section" ref={containerRef} className="py-32 bg-[var(--bg-color)] flex flex-col items-center justify-center border-t border-[var(--border-color)] relative overflow-hidden transition-colors duration-500">
      <div className="section-label">[ 03. PHYSICS & TRAIL ]</div>
      <div ref={trailContainerRef} id="trail-container" className="absolute inset-0 pointer-events-none z-0"></div>
      <div className="relative z-10 text-center mb-16 reveal-item fade-up">
        <h2 className="text-3xl font-display font-semibold text-[var(--text-main)]">Magnetic & Trail</h2>
      </div>
      <div className="relative z-10 flex flex-wrap justify-center gap-12">
        <MagneticButton label="DRAG ME" />
        <MagneticButton label="PULL ME" />
      </div>
    </section>
  );
};

export default MagneticPhysics;
