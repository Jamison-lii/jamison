
import React from 'react';

const ArchiveItem: React.FC<{ src: string; title: string }> = ({ src, title }) => (
  <div className="accordion-item group cursor-none hoverable">
    <img src={src} className="absolute inset-0 w-full h-full object-cover" alt={title} />
    <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors"></div>
    <div className="accordion-text">
      <h4 className="text-2xl font-semibold text-white">{title}</h4>
    </div>
  </div>
);

const Archives: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-[var(--bg-color)] border-t border-[var(--border-color)] relative transition-colors duration-500">
      <div className="section-label">[ 07. ARCHIVES ]</div>
      <div className="mb-12 flex justify-between items-end">
        <h3 className="text-4xl font-display font-semibold text-[var(--text-main)]">Archives</h3>
        <p className="text-[var(--text-muted)] text-sm">Hover to expand</p>
      </div>
      <div className="accordion-container flex flex-col md:flex-row gap-4 h-[70vh]">
        <ArchiveItem 
          src="../frontpick.jpg" 
          title="Picture of me" 
        />
        <ArchiveItem 
          src="../presentation.jpg" 
          title="Presenting at work" 
        />
        <ArchiveItem 
          src="../stares.jpg" 
          title="Coding at night" 
        />
        <ArchiveItem 
          src="../me.jpg" 
          title="Reflecting on myself" 
        />
      </div>
    </section>
  );
};

export default Archives;
