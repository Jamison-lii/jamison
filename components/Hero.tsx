
import React, { useEffect, useRef } from 'react';
import ParticleCanvas from './ParticleCanvas';

interface HeroProps {
  isLoaded: boolean;
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
}

const Hero: React.FC<HeroProps> = ({ isLoaded, mousePos }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isLoaded && containerRef.current) {
      const items = containerRef.current.querySelectorAll('.hero-anim');
      items.forEach((item, index) => {
        setTimeout(() => {
          item.classList.add('active');
        }, 100 + index * 100);
      });
    }
  }, [isLoaded]);

  const skills = ['UI/UX DESIGN', 'FIGMA', 'FRAMER', 'AURA.BUILD', 'LOVABLE', 'HTML/CSS'];

  return (
    <header ref={containerRef} className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[var(--bg-color)] transition-colors duration-500">
      <ParticleCanvas id="hero-canvas" mousePos={mousePos} />
      
      <div className="section-label">[ 00. PROFILE ]</div>
      
      <div className="ml-[-1300px]  relative z-10 w-full max-w-6xl px-6 grid md:grid-cols-[auto_1fr] gap-12 md:gap-24 items-center">
        <div className=" order-1 md:order-none flex justify-center md:justify-start">
          <div className="hero-anim fade-scale w-40 h-40 md:w-64 md:h-64 rounded-full border border-[var(--border-color)] p-1 relative group profile-wrapper transition-shadow duration-500">
            <div className="w-full h-full rounded-full overflow-hidden bg-[var(--glass-bg)] relative z-10">
              <img 
                src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg" 
                alt="Profile" 
                className="w-full h-full object-cover img-zoom-bw" 
              />
            </div>
          </div>
        </div>

        <div className="order-2 md:order-none text-center md:text-left">
          <h1 className="font-display text-6xl md:text-8xl font-semibold tracking-tighter leading-[0.9] mb-6 hero-anim fade-up text-[var(--text-main)]">
            Creative Developer
          </h1>
          
          <p className="text-lg text-[var(--text-muted)] leading-relaxed mb-10 max-w-2xl mx-auto md:mx-0 hero-anim fade-up">
            I am Himanshu Sharma, a Creative Developer & UI/UX Designer specializing in high-end interactions and motion-centric web experiences. I bridge the gap between design and engineering using Figma, Framer, and AI tools like Aura and Lovable.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-2 hero-anim fade-up">
            {skills.map((skill) => (
              <div key={skill} className="skill-pill hoverable px-3 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--glass-bg)] text-[9px] tracking-widest text-[var(--text-muted)] uppercase hover:bg-[var(--text-main)] hover:text-[var(--bg-color)] transition-colors duration-300 cursor-default">
                [{skill}]
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
