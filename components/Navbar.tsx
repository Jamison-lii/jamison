import React, { useState } from 'react';
import { Sun, Moon } from 'lucide-react';

interface NavbarProps {
  toggleTheme: () => void;
  isLightMode: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ toggleTheme, isLightMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed w-full z-50 px-8 py-6 flex justify-between items-center text-[var(--text-main)]">
        <div className="font-display font-semibold text-xl tracking-tighter hoverable">
          DEV.ELOPER
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
            <a href="#work" className="hoverable opacity-60 hover:opacity-100 transition-opacity">
              WORK
            </a>
            <a href="#about" className="hoverable opacity-60 hover:opacity-100 transition-opacity">
              ABOUT
            </a>
            <a href="#network-canvas" className="hoverable opacity-60 hover:opacity-100 transition-opacity">
              CONTACT
            </a>
          </div>

          <button
            onClick={toggleTheme}
            id="theme-toggle"
            className="hoverable p-2 rounded-full border border-[var(--border-color)] bg-[var(--glass-bg)] backdrop-blur-sm transition-colors relative overflow-hidden group w-10 h-10 flex items-center justify-center"
          >
            <Sun
              className={`w-4 h-4 theme-icon absolute transition-all duration-500 ${
                !isLightMode
                  ? 'rotate-0 scale-100 opacity-100'
                  : 'rotate-[-90deg] scale-0 opacity-0'
              }`}
            />
            <Moon
              className={`w-4 h-4 theme-icon absolute transition-all duration-500 ${
                isLightMode
                  ? 'rotate-0 scale-100 opacity-100'
                  : 'rotate-90 scale-0 opacity-0'
              }`}
            />
          </button>

          {/* ONLY CHANGE HERE */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="hoverable md:hidden border border-[var(--border-color)] px-6 py-2 rounded-full text-xs uppercase tracking-widest hover:bg-[var(--text-main)] hover:text-[var(--bg-color)] transition-colors"
          >
            Menu
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="fixed top-24 left-0 w-full bg-[var(--bg-color)] z-40 flex flex-col items-center gap-6 py-10 md:hidden">
          <a href="#work" className="hoverable text-sm tracking-wide">
            WORK
          </a>
          <a href="#about" className="hoverable text-sm tracking-wide">
            ABOUT
          </a>
          <a href="#network-canvas" className="hoverable text-sm tracking-wide">
            CONTACT
          </a>
        </div>
      )}
    </>
  );
};

export default Navbar;
