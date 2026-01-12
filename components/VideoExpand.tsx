
import React, { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';

const VideoExpand: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const centerDist = Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2);
      if (centerDist < window.innerHeight * 0.6) {
        const expand = 1 - (centerDist / (window.innerHeight * 0.6));
        wrapperRef.current.style.width = Math.min(70 + (expand * 30), 100) + '%';
        wrapperRef.current.style.borderRadius = (20 * (1 - expand)) + 'px';
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="py-20 bg-[var(--bg-color)] overflow-hidden relative transition-colors duration-500">
      <div className="section-label">[ 04. IMMERSIVE EXPAND ]</div>
      <div ref={wrapperRef} id="video-expand" className="video-expand-wrapper group hoverable">
        <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-150 group-hover:opacity-0 transition-all duration-500">
            <Play className="fill-white text-white" />
          </div>
        </div>
        <img 
          src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg" 
          className="w-full h-full object-cover" 
          alt="Video Thumb" 
        />
      </div>
    </section>
  );
};

export default VideoExpand;
