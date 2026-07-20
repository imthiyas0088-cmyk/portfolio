import React from 'react';
import { Coffee, Github, Linkedin, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] border-t border-white/5 py-12 relative overflow-hidden">
      {/* Decorative backdrop mesh */}
      <div className="absolute bottom-0 right-10 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <Coffee className="w-4 h-4" />
          </div>
          <span className="font-space font-bold text-sm tracking-tight text-white">
            IMTHIYAS<span className="text-primary">.A</span>
          </span>
        </div>

        {/* Copy */}
        <div className="text-xs text-mutedText text-center font-sans">
          &copy; {currentYear} Imthiyas A. Built with React + Vite + Tailwind CSS. All rights reserved.
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/imthiyas0088-cmyk"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-[#1E293B] hover:bg-[#253248] text-mutedText hover:text-text border border-white/5 flex items-center justify-center transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/imthiyas-a-251067368"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-[#1E293B] hover:bg-[#253248] text-mutedText hover:text-text border border-white/5 flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="w-8 h-8 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
