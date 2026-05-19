"use client";

import { motion } from "framer-motion";
import { Book, Globe, Flame, Star } from "lucide-react";

export default function Hobbies() {
  const hobbies = [
    {
      title: "Reading Books",
      subtitle: "Intellectual Exploration",
      description: "A source of quiet contemplation and intellectual growth. Reading expands my vocabulary of ideas, feeding curiosity across science, philosophy, and creative fiction.",
      icon: <Book className="text-brand-pink" size={32} />,
      accentColor: "#ff78b9",
      glowClass: "group-hover:shadow-[0_0_40px_rgba(255,120,185,0.15)]",
      bgColor: "from-brand-pink/5 to-transparent",
      graphic: (
        <svg className="w-full h-full opacity-10 group-hover:opacity-25 transition-opacity duration-500 absolute inset-0 pointer-events-none" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="30" fill="none" stroke="#ff78b9" strokeWidth="0.5" strokeDasharray="2, 2" className="animate-spin-slow" />
          <path d="M20,50 Q50,20 80,50" fill="none" stroke="#ff78b9" strokeWidth="0.5" />
          <path d="M20,55 Q50,25 80,55" fill="none" stroke="#ff78b9" strokeWidth="0.5" />
        </svg>
      )
    },
    {
      title: "Traveling",
      subtitle: "Cultural Adaptability",
      description: "Exploring landscapes between Rawalpindi, Lahore, and beyond. Journeying through historical cities teaches me to see the world from multi-dimensional perspectives.",
      icon: <Globe className="text-brand-purple" size={32} />,
      accentColor: "#c084fc",
      glowClass: "group-hover:shadow-[0_0_40px_rgba(192,132,252,0.15)]",
      bgColor: "from-brand-purple/5 to-transparent",
      graphic: (
        <svg className="w-full h-full opacity-10 group-hover:opacity-25 transition-opacity duration-500 absolute inset-0 pointer-events-none" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="35" fill="none" stroke="#c084fc" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="25" fill="none" stroke="#c084fc" strokeWidth="0.5" strokeDasharray="4, 4" className="animate-[spin_40s_linear_infinite]" />
          <line x1="50" y1="15" x2="50" y2="85" stroke="#c084fc" strokeWidth="0.5" />
          <line x1="15" y1="50" x2="85" y2="50" stroke="#c084fc" strokeWidth="0.5" />
        </svg>
      )
    },
    {
      title: "Cooking",
      subtitle: "Culinary Chemistry",
      description: "The delicious intersection of biochemistry and sensory art. I view recipe creation as empirical research—perfecting temperatures, reactions, and spice correlations.",
      icon: <Flame className="text-rose-gold" size={32} />,
      accentColor: "#f3a8b1",
      glowClass: "group-hover:shadow-[0_0_40px_rgba(243,168,177,0.15)]",
      bgColor: "from-rose-gold/5 to-transparent",
      graphic: (
        <svg className="w-full h-full opacity-10 group-hover:opacity-25 transition-opacity duration-500 absolute inset-0 pointer-events-none" viewBox="0 0 100 100">
          <polygon points="50,15 80,75 20,75" fill="none" stroke="#f3a8b1" strokeWidth="0.5" />
          <circle cx="50" cy="55" r="15" fill="none" stroke="#f3a8b1" strokeWidth="0.5" strokeDasharray="3, 1" />
          <circle cx="50" cy="55" r="5" fill="#f3a8b1" opacity="0.3" />
        </svg>
      )
    }
  ];

  return (
    <section 
      id="hobbies" 
      className="min-h-screen relative flex items-center justify-center py-28 px-6 md:px-20 overflow-hidden"
    >
      {/* Background neon elements */}
      <div className="absolute top-[20%] right-[10%] w-[320px] h-[320px] bg-brand-pink/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-[320px] h-[320px] bg-brand-purple/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="flex flex-col items-center mb-20 space-y-3 text-center">
            <span className="text-xs font-semibold tracking-[0.3em] text-brand-pink uppercase font-mono">
              05 // Human Element
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-brand-purple">
              Hobbies & Interests.
            </h2>
            <div className="h-1 w-32 bg-gradient-to-r from-brand-pink to-brand-purple rounded-full"></div>
          </div>

          {/* Cards container */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {hobbies.map((hobby, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`group relative glass-card p-10 rounded-3xl border border-white/5 bg-gradient-to-b ${hobby.bgColor} transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between items-start text-left hover:border-white/10 ${hobby.glowClass} h-full`}
              >
                
                {/* SVG Graphics background */}
                {hobby.graphic}

                <div className="space-y-8 relative z-10 w-full">
                  {/* Top line with icon & star */}
                  <div className="flex justify-between items-center w-full">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:border-white/20 transition-all duration-300">
                      {hobby.icon}
                    </div>
                    <Star className="text-white/10 group-hover:text-brand-pink/40 group-hover:animate-pulse transition-colors" size={20} />
                  </div>

                  {/* Text group */}
                  <div className="space-y-2">
                    <span 
                      className="text-[10px] font-mono tracking-widest uppercase font-semibold"
                      style={{ color: hobby.accentColor }}
                    >
                      {hobby.subtitle}
                    </span>
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      {hobby.title}
                    </h3>
                    <p className="text-gray-300 font-light text-sm md:text-base leading-relaxed pt-2">
                      {hobby.description}
                    </p>
                  </div>
                </div>

                {/* Bottom line status */}
                <div className="w-full pt-8 mt-8 border-t border-white/5 text-[10px] font-mono text-gray-500 uppercase tracking-widest flex justify-between relative z-10">
                  <span>Balance: Active</span>
                  <span>System: Good</span>
                </div>

              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
