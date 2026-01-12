
import React, { useEffect, useRef } from 'react';

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });

    const items = sectionRef.current?.querySelectorAll('.reveal-item');
    items?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-32 px-6 md:px-12 bg-[var(--bg-color)] border-t border-[var(--border-color)] relative transition-colors duration-500">
      <div className="section-label">[ 02. PHILOSOPHY ]</div>
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        <h2 className="text-4xl md:text-6xl font-display font-semibold leading-[0.9] mb-8 reveal-item fade-up text-[var(--text-main)]">
          Digital<br />Craftsman
        </h2>
        <div className="space-y-6 text-[var(--text-muted)] text-lg leading-relaxed max-w-2xl">
          <p className="reveal-item fade-up">
            Beyond the code, I focus on the feeling of the interface. Every micro-interaction is an opportunity to delight the user.
          </p>
          <p className="reveal-item fade-up">
            Based in India, working globally with forward-thinking brands.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
