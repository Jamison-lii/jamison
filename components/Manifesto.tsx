
import React, { useEffect, useRef } from 'react';

const Manifesto: React.FC = () => {
  const textRef = useRef<HTMLParagraphElement>(null);
  const text = "We craft digital experiences that defy expectations. Smooth. Silent. Significant.";

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        entries[0].target.querySelectorAll('span').forEach((s: any) => {
          s.style.opacity = '1';
          s.style.transform = 'translateY(0)';
        });
      }
    });

    if (textRef.current) observer.observe(textRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-32 px-6 bg-[var(--bg-color)] border-t border-[var(--border-color)] relative flex items-center justify-center min-h-[50vh] transition-colors duration-500">
      <div className="section-label">[ 05. MANIFESTO ]</div>
      <div className="text-center max-w-4xl mx-auto">
        <p ref={textRef} className="text-2xl md:text-5xl font-light leading-relaxed text-[var(--text-muted)]">
          {text.split(' ').map((word, i) => (
            <span 
              key={i} 
              style={{ 
                display: 'inline-block', 
                opacity: 0, 
                transform: 'translateY(20px)', 
                transition: `all 0.5s ease-out ${i * 0.05}s` 
              }}
            >
              {word}&nbsp;
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};

export default Manifesto;
