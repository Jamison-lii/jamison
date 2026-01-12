
import React, { useEffect, useRef } from 'react';
import { Box } from 'lucide-react';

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
        <WorkItem 
          src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg" 
          title="Fluidity" 
          subtitle="Cinematic Focus" 
        />
        <WorkItem 
          src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg" 
          title="Depth" 
          subtitle="Lag Effect" 
          mt={true}
        />
        <WorkItem 
          src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg" 
          title="Perspective" 
          subtitle="Interactive 3D" 
          isTilt={true}
        />
        <WorkItem 
          src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5bab247f-35d9-400d-a82b-fd87cfe913d2_1600w.webp" 
          title="Neon" 
          subtitle="WebGL Experiment" 
          mt={true}
        />
        <WorkItem 
          src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/30104e3c-5eea-4b93-93e9-5313698a7156_1600w.webp" 
          title="Structure" 
          subtitle="Brutalism" 
        />
        <WorkItem 
          src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg" 
          title="Ethereal" 
          subtitle="Shader Art" 
          mt={true}
        />
      </div>
    </section>
  );
};

export default WorkGrid;
