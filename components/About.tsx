"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Compass, Search } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: <GraduationCap className="text-brand-pink" size={24} />,
      label: "Education",
      value: "BS Biochemistry",
      desc: "COMSATS University",
    },
    {
      icon: <MapPin className="text-brand-purple" size={24} />,
      label: "Location",
      value: "Pakistan",
      desc: "Rawalpindi • Lahore",
    },
    {
      icon: <Compass className="text-rose-gold" size={24} />,
      label: "Interests",
      value: "Molecular Biology",
      desc: "Genomics & Bio-innovation",
    },
    {
      icon: <Search className="text-brand-pink" size={24} />,
      label: "Focus",
      value: "Scientific Research",
      desc: "Analytical Diagnostics",
    },
  ];

  return (
    <section 
      id="about" 
      className="min-h-screen relative flex items-center justify-center py-28 px-6 md:px-20 overflow-hidden"
    >
      {/* Background radial lighting */}
      <div className="absolute top-[30%] right-[5%] w-[450px] h-[450px] bg-brand-purple/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-[350px] h-[350px] bg-brand-pink/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="flex flex-col mb-16 space-y-3 text-left">
            <span className="text-xs font-semibold tracking-[0.3em] text-brand-pink uppercase font-mono">
              01 // Storytelling
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-brand-purple">
              About Me.
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-brand-pink to-brand-purple rounded-full"></div>
          </div>

          {/* Content Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Story Text Column */}
            <div className="lg:col-span-7 space-y-6 text-gray-300 text-lg font-light leading-relaxed">
              <p>
                Hello! I am <strong className="text-white font-semibold">Samra Ahmed</strong>, a dedicated biochemistry student and research enthusiast. 
                My scientific journey is driven by a profound curiosity about the molecular structures and chemical pathways that define biological life. 
                Currently studying at <strong className="text-brand-pink font-medium">COMSATS University</strong>, I split my time between the vibrant cultural 
                cities of Rawalpindi and Lahore, Pakistan.
              </p>
              
              <p>
                I view science not just as a field of study, but as an ever-evolving narrative of innovation. 
                My passion lies in <strong className="text-brand-purple font-medium">understanding biological sciences</strong>, decoding molecular systems, 
                and conducting research to solve critical biochemical puzzles. I believe that dedication to academic growth and rigid analytical thinking 
                are the cornerstones of significant scientific discovery.
              </p>

              <p>
                As a future scientist, I aim to bridge laboratory findings with real-world biotechnology breakthroughs. 
                Whether exploring enzyme activities, conducting genomic analysis, or researching molecular systems, 
                I approach academic work with a blend of structured curiosity, creative problem-solving, and a dedication to scientific precision.
              </p>
            </div>

            {/* Quick Stats Grid Column */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
              {cards.map((card, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="glass-card p-6 rounded-2xl flex flex-col items-start space-y-4 text-left border border-white/5 relative overflow-hidden group"
                >
                  {/* Subtle inner card lights */}
                  <div className="absolute -top-12 -right-12 w-24 h-24 bg-brand-pink/5 rounded-full blur-xl group-hover:bg-brand-pink/15 transition-colors duration-500" />
                  
                  {/* Icon */}
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-brand-pink/30 transition-all duration-300 group-hover:scale-105">
                    {card.icon}
                  </div>
                  
                  {/* Card Labels */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">
                      {card.label}
                    </span>
                    <h3 className="text-lg font-bold text-white tracking-wide">
                      {card.value}
                    </h3>
                    <p className="text-xs text-gray-400 font-medium">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
