"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Microscope } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navItems = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Research", href: "#research" },
    { label: "Hobbies", href: "#hobbies" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      for (const item of navItems) {
        const targetId = item.href.substring(1);
        const element = document.getElementById(targetId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(targetId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      {/* Floating Center Navbar */}
      <motion.nav 
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] md:w-auto px-6 py-3.5 rounded-full glass-panel border border-brand-pink/15 backdrop-blur-xl flex items-center justify-between gap-10 shadow-[0_8px_32px_rgba(7,3,10,0.4)]"
      >
        {/* Brand Logo / Emblem */}
        <a 
          href="#hero" 
          onClick={(e) => handleNavClick(e, "#hero")}
          className="flex items-center gap-2 group text-white hover:text-brand-pink transition-colors duration-300"
        >
          <div className="p-1.5 rounded-full bg-brand-pink/10 border border-brand-pink/20 group-hover:border-brand-pink/50 transition-all duration-300 group-hover:scale-105">
            <Microscope className="w-5 h-5 text-brand-pink animate-pulse-glow" />
          </div>
          <span className="font-semibold tracking-[0.15em] text-sm font-sans uppercase">
            Samra Ahmed
          </span>
        </a>

        {/* Desktop Navigation Link Items */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative text-xs tracking-widest uppercase font-medium transition-all duration-300 px-3 py-1.5 hover:text-brand-pink ${
                  isActive ? "text-brand-pink" : "text-gray-400"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-brand-pink to-brand-purple rounded-full shadow-[0_0_10px_rgba(255,163,196,0.6)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Mobile Hamburger toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-1 text-gray-300 hover:text-brand-pink transition-colors focus:outline-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </motion.nav>

      {/* Mobile Drawer Menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-4 top-24 z-40 md:hidden p-6 rounded-3xl glass-panel border border-brand-pink/15 backdrop-blur-2xl flex flex-col gap-4 shadow-2xl"
          >
            {navItems.map((item, idx) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <motion.a
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-sm tracking-[0.2em] uppercase py-3 border-b border-white/5 last:border-0 ${
                    isActive ? "text-brand-pink font-semibold" : "text-gray-400"
                  }`}
                >
                  {item.label}
                </motion.a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
