"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, Mail, Sparkles, Binary, Award } from "lucide-react";

const TypewriterRoles = () => {
  const roles = [
    "Biochemistry Student",
    "Research Enthusiast",
    "Future Scientist",
    "Academic Research Specialist"
  ];
  
  const [roleIdx, setRoleIdx] = useState(0);
  const [subText, setSubText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = roles[roleIdx];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setSubText(prev => prev.substring(0, prev.length - 1));
      }, 30);
    } else {
      timer = setTimeout(() => {
        setSubText(currentFullText.substring(0, subText.length + 1));
      }, 60);
    }
    
    if (!isDeleting && subText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 2500); // Wait before delete
    } else if (isDeleting && subText === "") {
      setIsDeleting(false);
      setRoleIdx(prev => (prev + 1) % roles.length);
    }
    
    return () => clearTimeout(timer);
  }, [subText, isDeleting, roleIdx]);
  
  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-pink via-rose-gold to-brand-purple font-medium tracking-wide">
      {subText}
      <span className="inline-block w-[2px] h-[1em] ml-1 bg-brand-pink animate-pulse align-middle"></span>
    </span>
  );
};

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navbarHeight,
        behavior: "smooth"
      });
    }
  };

  return (
    <section 
      id="hero" 
      className="min-h-screen relative flex items-center justify-center pt-28 pb-20 px-6 md:px-20 overflow-hidden"
    >
      {/* Background lights & shapes */}
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-brand-pink/10 rounded-full blur-[120px] animate-aurora pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-brand-purple/10 rounded-full blur-[150px] animate-aurora pointer-events-none" />

      {/* Grid line backgrounds */}
      <div className="absolute inset-0 scientific-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left Column - Information */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 space-y-8 text-left"
        >
          {/* Welcome Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-pink/5 border border-brand-pink/20">
            <Sparkles className="w-4 h-4 text-brand-pink animate-spin-slow" />
            <span className="text-xs font-semibold tracking-[0.25em] text-brand-pink uppercase font-sans">
              Welcome to my space
            </span>
          </div>

          {/* Name Header */}
          <div className="space-y-2">
            <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-rose-gold drop-shadow-[0_0_30px_rgba(255,163,196,0.15)]">
              Samra Ahmed
            </h1>
            <div className="h-6 md:h-10 flex items-center mt-2">
              <p className="text-xl md:text-3xl font-light text-gray-300 tracking-wide">
                <TypewriterRoles />
              </p>
            </div>
          </div>

          {/* Introduction Statement */}
          <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed max-w-2xl">
            Passionate about scientific discovery, biochemistry research, and academic excellence. 
            Dedicated to exploring innovation through science while balancing creativity, curiosity, 
            and lifelong learning.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-5 pt-4">
            <button
              onClick={() => handleScrollTo("research")}
              className="group px-8 py-3.5 rounded-full bg-gradient-to-r from-brand-pink to-brand-purple text-brand-dark font-semibold text-sm tracking-wider uppercase transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,120,185,0.4)] hover:-translate-y-1 flex items-center gap-2"
            >
              View Portfolio
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => handleScrollTo("contact")}
              className="px-8 py-3.5 rounded-full bg-white/5 border border-brand-pink/20 hover:border-brand-pink/60 text-white font-semibold text-sm tracking-wider uppercase transition-all duration-300 hover:bg-brand-pink/5 hover:-translate-y-1 flex items-center gap-2 backdrop-blur-md"
            >
              Contact Me
              <Mail className="w-4 h-4 text-brand-pink" />
            </button>
          </div>

          {/* Micro-metrics metrics bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-10 border-t border-white/5 max-w-xl">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-brand-pink/5 border border-brand-pink/15">
                <Binary className="w-5 h-5 text-brand-pink" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">Institution</div>
                <div className="text-sm font-semibold text-white">COMSATS Univ.</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-brand-purple/5 border border-brand-purple/15">
                <Award className="w-5 h-5 text-brand-purple" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">Major</div>
                <div className="text-sm font-semibold text-white">Biochemistry</div>
              </div>
            </div>
          </div>

        </motion.div>

        {/* Right Column - Avatar Visuals */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center relative select-none"
        >
          {/* Scientific floating frame */}
          <div className="relative w-[320px] h-[400px] md:w-[380px] md:h-[480px] animate-float">
            
            {/* Background glowing frame border */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-pink to-brand-purple rounded-3xl opacity-30 blur-[15px] pointer-events-none" />

            {/* Glassmorphic display box */}
            <div className="relative w-full h-full glass-card rounded-3xl overflow-hidden border border-white/10 p-4 flex flex-col justify-between">
              
              {/* Top lab bar visual */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[10px] text-brand-pink/60 font-mono tracking-widest uppercase">
                <span>Subject: S_AHMED</span>
                <span className="w-2 h-2 rounded-full bg-brand-pink animate-pulse"></span>
              </div>

              {/* Avatar image container */}
              <div className="relative flex-grow my-4 rounded-2xl overflow-hidden border border-brand-pink/10 shadow-[inset_0_0_20px_rgba(255,163,196,0.15)]">
                <Image
                  src="/samra_profile.png"
                  alt="Samra Ahmed"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center brightness-105 contrast-[1.02]"
                  priority
                />
              </div>

              {/* Bottom bio status panel */}
              <div className="border-t border-white/10 pt-3 text-left">
                <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono tracking-wider mb-1">
                  <span>BIOSTATUS: ACTIVE</span>
                  <span>SYS_TEMP: 36.8°C</span>
                </div>
                <div className="text-xs text-brand-pink font-semibold uppercase tracking-wider">
                  Rawalpindi / Lahore, Pakistan
                </div>
              </div>
            </div>

            {/* Anti-gravity floating elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 px-4 py-2 rounded-2xl glass-panel border border-brand-pink/20 flex items-center gap-2 text-xs font-mono text-brand-pink"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <span>RESEARCH: ENTHUSIAST</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 px-4 py-2 rounded-2xl glass-panel border border-brand-purple/20 flex items-center gap-2 text-xs font-mono text-brand-purple"
            >
              <span>COMSATS_UNIV //</span>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
