
import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkGrid from './components/WorkGrid';
import About from './components/About';
import MagneticPhysics from './components/MagneticPhysics';
import VideoExpand from './components/VideoExpand';
import Manifesto from './components/Manifesto';
import Marquee from './components/Marquee';
import Archives from './components/Archives';
import ParticleCanvas from './components/ParticleCanvas';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Global Mouse Tracking
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((scrollTop / docHeight) * 100);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleTheme = () => {
    setIsLightMode(!isLightMode);
    document.body.classList.toggle('light-mode');
  };

  return (
    <>
      <Preloader onLoaded={() => setIsLoaded(true)} />
      
      <div className="noise-overlay"></div>
      <Cursor mousePos={mousePos} />
      
      <div 
        id="progress-bar" 
        className="fixed top-0 left-0 h-[2px] bg-[var(--text-main)] z-[100] transition-all duration-100 ease-linear"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      <Navbar toggleTheme={toggleTheme} isLightMode={isLightMode} />

      <main className="main-content">
        <Hero isLoaded={isLoaded} mousePos={mousePos} />
        <WorkGrid />
        <About />
        <MagneticPhysics mousePos={mousePos} />
        <VideoExpand />
        <Manifesto />
        <Marquee />
        <Archives />
        
        <section className="   h-[80vh] bg-[var(--bg-color)] relative border-t border-[var(--border-color)] flex items-center justify-center overflow-hidden transition-colors duration-500">
          <div className="section-label">[ 08. PARTICLE SYSTEM ]</div>
          <ParticleCanvas id="network-canvas" mousePos={mousePos} />
          <div className="ml-[-900px] xl:ml-[-1500px] lg:ml-[-1000px] md:ml-[-800px] ls:ml-[-700px] max-sm:ml-[-400px] relative z-10 text-center pointer-events-none">
            <h2 className="text-6xl md:text-8xl font-display font-semibold tracking-tighter mb-6 text-[var(--text-main)]">Connect</h2>
          <div className="flex flex-wrap gap-4 justify-center">
  {/* Email */}
  <a 
    href="mailto:jamisonlii56@gmail.com?subject=New Project Inquiry"
    className="inline-block pointer-events-auto bg-[var(--text-main)] text-[var(--bg-color)] px-8 py-4 rounded-full font-semibold hover:scale-110 transition-transform duration-300 hoverable"
  >
    Start Project (Email)
  </a>

  {/* WhatsApp */}
  <a 
    href="https://wa.me/237695425977?text=Hi%20I%20want%20to%20start%20a%20project%20with%20you"
    target="_blank"
    className="inline-block pointer-events-auto border border-[var(--border-color)] text-[var(--text-main)] px-8 py-4 rounded-full font-semibold hover:bg-[var(--text-main)] hover:text-[var(--bg-color)] transition-all duration-300 hoverable"
  >
    WhatsApp
  </a>
</div>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default App;
