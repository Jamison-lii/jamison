
import React, { useEffect, useRef } from 'react';
import { Box } from 'lucide-react';
import { Link } from 'react-router-dom';

const WorkItem: React.FC<{ 
  src: string; 
  title: string; 
  subtitle: string; 
  mt?: boolean;
  isTilt?: boolean;
}> = ({ src, title, subtitle, mt, isTilt }) => {
  const tiltRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isTilt || !tiltRef.current || !cardRef.current) return;

    const wrap = tiltRef.current;
    const card = cardRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -30;
      card.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`;
    };

    const handleMouseLeave = () => {
      card.style.transform = `perspective(1000px) rotateX(0) rotateY(0)`;
    };

    wrap.addEventListener('mousemove', handleMouseMove);
    wrap.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      wrap.removeEventListener('mousemove', handleMouseMove);
      wrap.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isTilt]);

  if (isTilt) {
    return (
      <div ref={tiltRef} className="group cursor-pointer hoverable">
        <div ref={cardRef} className="tilt-card aspect-[3/4] rounded-lg bg-neutral-900 border border-[var(--border-color)] relative overflow-hidden flex items-center justify-center">
          <img src={src} className="absolute inset-0 w-full h-full object-cover opacity-50" alt={title} />
          <div className="tilt-inner text-center z-20 mix-blend-difference">
            <Box className="w-12 h-12 mx-auto mb-4 text-white" />
            <span className="text-sm tracking-widest uppercase text-white">{subtitle}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${mt ? 'md:mt-12' : ''} group cursor-pointer hoverable relative overflow-hidden rounded-lg aspect-[3/4]`}>
      <img src={src} className="absolute inset-0 w-full h-full object-cover img-zoom-bw" alt={title} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
      <div className="absolute bottom-6 left-6 z-30">
        <h3 className="text-xl font-medium text-white">{title}</h3>
        <p className="text-xs text-neutral-400">{subtitle}</p>
      </div>
    </div>
  );
};

const WorkGrid: React.FC = () => {
  return (
    <section id="work" className="py-32 px-6 md:px-12 bg-[var(--bg-color)] border-t border-[var(--border-color)] relative transition-colors duration-500">
      <div className="section-label">[ 01. SELECTED WORKS ]</div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <a href="https://clocutz.vercel.app/" target="_blank" rel="noopener noreferrer">
        <WorkItem 
          src="../cutz1.png" 
          title="Clocutz website" 
          subtitle="A website for clocutz barber shop" 
        />
        </a>
       <a href="https://hirehub-rust-one.vercel.app/">
        <WorkItem 
          src="../hirehub.png" 
          title="Hirehub" 
          subtitle="Build a resume with ease" 
          mt={true}
        />
        </a>
        <a href="https://wishly-one.vercel.app/" target="_blank" rel="noopener noreferrer">
        <WorkItem 
          src="../wishly.png" 
          title="Wishly" 
          subtitle="Create cards to celebrate special moments" 
          isTilt={true}
        />
        </a>
        <a href="https://co-cart-nine.vercel.app/">
        <WorkItem 
          src="../cocart.png" 
          title="Co-Cart" 
          subtitle="Pool your money with others and benefit off bulk discounts" 
          mt={true}
        />
        </a>
        <a href="https://virtualr-jet.vercel.app/">
        <WorkItem 
          src="../virtualr.png" 
          title="Virtualr" 
          subtitle="A virtual reality tool site for dev's " 
        />
        </a>
        <a href="https://hustlers-conf.vercel.app/">
        <WorkItem 
          src="../Hustle.png" 
          title="Hustle" 
          subtitle="A job finder platform for hustlers" 
          mt={true}
        />
        </a>
      </div>
    </section>
  );
};

export default WorkGrid;
