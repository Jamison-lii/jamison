
import React, { useEffect, useRef } from 'react';
import { Github, Twitter, Linkedin, Youtube, Instagram , Facebook } from 'lucide-react';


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
      <div className="section-label">[ 02. Who am I? ]</div>
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        <h2 className="text-4xl md:text-6xl font-display font-semibold leading-[0.9] mb-8 reveal-item fade-up text-[var(--text-main)]">
  Frontend<br />Engineer
</h2>
       <div className="space-y-6 text-[var(--text-muted)] text-lg leading-relaxed max-w-2xl">
  <p className="reveal-item fade-up">
    I’m a frontend developer and content creator focused on building clean, interactive
    interfaces that feel as good as they look. I turn ideas into real products using
    modern frontend tools, strong design principles, and a solid engineering mindset.
  </p>

  <p className="reveal-item fade-up">
    I document my journey publicly — sharing what I learn, what I build, and what breaks.
    Based in Cameroon, I work globally and create content for everyone who want to build,
    ship, and grow in public like me.
  </p>
</div>
      </div>

      <div className="reveal-item fade-up mt-12 flex flex-wrap justify-center gap-4">
  <a
    href="https://github.com/yourusername"
    target="_blank"
    rel="noopener noreferrer"
    className="hoverable p-3 rounded-full border border-[var(--border-color)] bg-[var(--glass-bg)] text-[var(--text-muted)] hover:bg-[var(--text-main)] hover:text-[var(--bg-color)] transition-all duration-300"
  >
    <Github size={18} />
  </a>

  <a
    href="https://twitter.com/yourusername"
    target="_blank"
    rel="noopener noreferrer"
    className="hoverable p-3 rounded-full border border-[var(--border-color)] bg-[var(--glass-bg)] text-[var(--text-muted)] hover:bg-[var(--text-main)] hover:text-[var(--bg-color)] transition-all duration-300"
  >
    <Twitter size={18} />
  </a>

  <a
    href="https://linkedin.com/in/yourusername"
    target="_blank"
    rel="noopener noreferrer"
    className="hoverable p-3 rounded-full border border-[var(--border-color)] bg-[var(--glass-bg)] text-[var(--text-muted)] hover:bg-[var(--text-main)] hover:text-[var(--bg-color)] transition-all duration-300"
  >
    <Linkedin size={18} />
  </a>

  <a
    href="https://youtube.com/@yourusername"
    target="_blank"
    rel="noopener noreferrer"
    className="hoverable p-3 rounded-full border border-[var(--border-color)] bg-[var(--glass-bg)] text-[var(--text-muted)] hover:bg-[var(--text-main)] hover:text-[var(--bg-color)] transition-all duration-300"
  >
    <Youtube size={18} />
  </a>

  <a
    href="https://instagram.com/yourusername"
    target="_blank"
    rel="noopener noreferrer"
    className="hoverable p-3 rounded-full border border-[var(--border-color)] bg-[var(--glass-bg)] text-[var(--text-muted)] hover:bg-[var(--text-main)] hover:text-[var(--bg-color)] transition-all duration-300"
  >
    <Instagram size={18} />
  </a>

  <a
    href="https://facebook.com/yourusername"
    target="_blank"
    rel="noopener noreferrer"
    className="hoverable p-3 rounded-full border border-[var(--border-color)] bg-[var(--glass-bg)] text-[var(--text-muted)] hover:bg-[var(--text-main)] hover:text-[var(--bg-color)] transition-all duration-300"
  >
    <Facebook size={18} />
  </a>
</div>

    </section>
  );
};

export default About;
