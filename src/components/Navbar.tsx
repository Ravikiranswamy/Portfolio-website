import React, { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { SITE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-3 md:px-6 pt-3">
      <div
        className={`glass max-w-7xl mx-auto rounded-2xl px-5 md:px-8 flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'py-2.5 !bg-[#111113]/80' : 'py-3.5'
        }`}
      >
        <a
          href="/"
          className="text-white text-2xl font-black tracking-tight uppercase group flex items-center"
        >
          <span className="text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">
            {SITE.name.charAt(0)}
          </span>
          <span className="group-hover:text-red-500 transition-colors duration-300">
            {SITE.name.slice(1)}
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-xs md:text-sm font-bold text-gray-400 uppercase tracking-[0.15em] transition-colors duration-300 hover:text-white group"
            >
              {item.label}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-red-600 transition-all duration-300 ease-out group-hover:w-full shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
            </a>
          ))}
        </div>

        {/* Action Buttons & Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href={SITE.resumeUrl}
            download="Ravikiran-Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 glass-chip px-4 py-2 rounded-full text-gray-200 hover:text-white text-xs font-bold uppercase tracking-wider"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>
          <a
            href="#contact"
            className="hidden sm:inline-block glass-red px-5 py-2 rounded-full text-white text-xs font-bold uppercase tracking-wider"
          >
            Let's Talk
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden glass-chip grid h-9 w-9 place-items-center rounded-xl text-gray-200 hover:text-white"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden glass max-w-7xl mx-auto mt-2 rounded-2xl p-3 flex flex-col gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-[0.15em] text-gray-200 hover:text-white hover:bg-white/5 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href={SITE.resumeUrl}
            download="Ravikiran-Resume.pdf"
            onClick={() => setMenuOpen(false)}
            className="sm:hidden glass-chip mt-1 px-5 py-3 rounded-xl inline-flex items-center justify-center gap-2 text-gray-100 text-xs font-bold uppercase tracking-wider"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </a>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="sm:hidden glass-red mt-1 px-5 py-3 rounded-xl text-center text-white text-xs font-bold uppercase tracking-wider"
          >
            Let's Talk
          </a>
        </div>
      )}
    </nav>
  );
};
