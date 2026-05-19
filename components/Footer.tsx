"use client";

import { Microscope, Heart, Mail } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="relative w-full py-12 px-6 md:px-20 overflow-hidden z-20 border-t border-white/5 bg-brand-dark/40 backdrop-blur-md">
      
      {/* Laser line separator with glowing center */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-brand-pink/40 to-transparent">
        <div className="absolute left-1/2 -translate-x-1/2 -top-[1.5px] w-24 h-1 bg-brand-pink rounded-full shadow-[0_0_12px_#ff78b9]" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand logo & copyright */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <a 
            href="#hero" 
            onClick={handleScrollToTop}
            className="flex items-center gap-2 group text-white hover:text-brand-pink transition-colors duration-300"
          >
            <Microscope className="w-5 h-5 text-brand-pink" />
            <span className="font-semibold tracking-[0.2em] text-xs font-sans uppercase">
              Samra Ahmed
            </span>
          </a>
          <p className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">
            © {new Date().getFullYear()} // All Rights Reserved. Code: Bio-Interface.
          </p>
        </div>

        {/* Made with statement */}
        <div className="flex items-center gap-1.5 text-xs text-gray-400 font-light">
          <span>Designed with</span>
          <Heart className="w-3.5 h-3.5 text-brand-pink animate-pulse" />
          <span>for Biochemistry & Innovation</span>
        </div>

        {/* Short footer social shortcuts */}
        <div className="flex items-center gap-5 text-gray-400">
          <a 
            href="mailto:Samrahhh786@gmail.com" 
            className="hover:text-brand-pink transition-colors duration-300"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-brand-pink transition-colors duration-300 flex items-center"
            aria-label="LinkedIn"
          >
            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-brand-pink transition-colors duration-300 flex items-center"
            aria-label="Instagram"
          >
            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </div>

      </div>
    </footer>
  );
}
