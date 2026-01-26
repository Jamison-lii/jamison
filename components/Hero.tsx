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

  const skills = [
    'UI/UX DESIGN',
    'FIGMA',
    'FRAMER',
    'AURA.BUILD',
    'LOVABLE',
    'HTML/CSS',
  ];

  return (
    <header
      ref={containerRef}
      className="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden bg-[var(--bg-color)] transition-colors duration-500"
    >
      <ParticleCanvas id="hero-canvas" mousePos={mousePos} />

      <div className="section-label">[ 00. PROFILE ]</div>

      <div className="relative  xl:ml-[-1200px] lg:ml-[-1000px] md:ml-[-800px] ls:ml-[-700px] max-sm:ml-[-400px] z-10 w-full max-w-6xl px-6 mx-auto grid lg:grid-cols-[auto_1fr] gap-10 lg:gap-24 items-center">
        {/* Profile Image */}
        <div className="order-1 lg:order-none flex justify-center lg:justify-start">
          <div className="hero-anim fade-scale w-32 h-32 sm:w-40 sm:h-40 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full border border-[var(--border-color)] p-1 relative group profile-wrapper transition-shadow duration-500">
            <div className="w-full h-full rounded-full overflow-hidden bg-[var(--glass-bg)] relative z-10">
              <img
                src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg"
                alt="Profile"
                className="w-full h-full object-cover img-zoom-bw"
              />
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="order-2 lg:order-none text-center lg:text-left">
          <h1 className="hero-anim fade-up font-display font-semibold tracking-tighter leading-[0.95] mb-6 text-[var(--text-main)] text-4xl sm:text-5xl md:text-6xl lg:text-8xl">
            Creative Developer
          </h1>

          <p className="hero-anim fade-up text-base sm:text-lg text-[var(--text-muted)] leading-relaxed mb-10 max-w-prose mx-auto lg:mx-0">
            I am Himanshu Sharma, a Creative Developer & UI/UX Designer
            specializing in high-end interactions and motion-centric web
            experiences. I bridge the gap between design and engineering using
            Figma, Framer, and AI tools like Aura and Lovable.
          </p>

          <div className="hero-anim fade-up flex flex-wrap justify-center sm:justify-start gap-2">
            {skills.map((skill) => (
              <div
                key={skill}
                className="skill-pill hoverable px-3 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--glass-bg)] text-[9px] tracking-widest text-[var(--text-muted)] uppercase hover:bg-[var(--text-main)] hover:text-[var(--bg-color)] transition-colors duration-300 cursor-default"
              >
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
