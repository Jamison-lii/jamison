
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="footer-fixed bg-[var(--bg-color)] text-[var(--text-main)] transition-colors duration-500">
      <div className="max-w-7xl w-full px-6 flex flex-col items-center text-center">
        <h2 className="text-[10vw] font-display font-semibold leading-none tracking-tighter text-[var(--text-muted)]">
          DEV.ELOPER
        </h2>
        <div className="mt-12 text-[var(--text-muted)] text-xs uppercase tracking-widest">
          © 2025 HIMANSHU SHARMA. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
