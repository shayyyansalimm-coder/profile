"use client";

import { motion } from "framer-motion";
import { 
  Microscope, 
  Dna, 
  TrendingUp, 
  BookOpen, 
  FlaskConical, 
  Binary, 
  Presentation, 
  Brain, 
  MessageSquare, 
  FileSpreadsheet 
} from "lucide-react";

export default function Skills() {
  const skills = [
    {
      name: "Scientific Research",
      icon: <Microscope className="text-brand-pink" size={24} />,
      level: 95,
      desc: "Methodological investigation, experimental design, and literature compilation.",
    },
    {
      name: "Biochemistry",
      icon: <Dna className="text-brand-purple" size={24} />,
      level: 92,
      desc: "Molecular structures, chemical processes, enzyme activities, and pathways.",
    },
    {
      name: "Research Analysis",
      icon: <TrendingUp className="text-rose-gold" size={24} />,
      level: 90,
      desc: "Qualitative and quantitative analysis of biochemical and scientific parameters.",
    },
    {
      name: "Academic Writing",
      icon: <BookOpen className="text-brand-pink" size={24} />,
      level: 88,
      desc: "Writing structured research proposals, reports, and scientific manuscripts.",
    },
    {
      name: "Laboratory Knowledge",
      icon: <FlaskConical className="text-brand-purple" size={24} />,
      level: 85,
      desc: "Safe lab operations, spectrometry, chemical preparations, and equipment usage.",
    },
    {
      name: "Data Interpretation",
      icon: <Binary className="text-rose-gold" size={24} />,
      level: 88,
      desc: "Analyzing laboratory data readings and establishing correlation studies.",
    },
    {
      name: "Presentation Skills",
      icon: <Presentation className="text-brand-pink" size={24} />,
      level: 90,
      desc: "Communicating complex scientific models to broad and specialist audiences.",
    },
    {
      name: "Critical Thinking",
      icon: <Brain className="text-brand-purple" size={24} />,
      level: 94,
      desc: "Identifying research anomalies, analyzing pathways, and hypothesis building.",
    },
    {
      name: "Communication Skills",
      icon: <MessageSquare className="text-rose-gold" size={24} />,
      level: 92,
      desc: "Collaborative research engagement and constructive academic peer dialogues.",
    },
    {
      name: "Scientific Documentation",
      icon: <FileSpreadsheet className="text-brand-pink" size={24} />,
      level: 90,
      desc: "Rigid documentation of experimental logs, parameters, and findings.",
    },
  ];

  return (
    <section 
      id="skills" 
      className="min-h-screen relative flex items-center justify-center py-28 px-6 md:px-20 overflow-hidden"
    >
      {/* Background lights */}
      <div className="absolute top-[20%] left-[5%] w-[400px] h-[400px] bg-brand-pink/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[400px] h-[400px] bg-brand-purple/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="flex flex-col items-center mb-20 space-y-3 text-center">
            <span className="text-xs font-semibold tracking-[0.3em] text-brand-pink uppercase font-mono">
              02 // Competencies
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-brand-purple">
              Technical Arsenal.
            </h2>
            <div className="h-1 w-32 bg-gradient-to-r from-brand-pink to-brand-purple rounded-full"></div>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {skills.map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9, y: 35 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="glass-card p-6 rounded-2xl flex flex-col justify-between items-start text-left border border-white/5 group relative h-full hover:shadow-[0_12px_30px_rgba(255,120,185,0.08)]"
              >
                {/* Glow ring */}
                <div className="absolute inset-0 border border-brand-pink/0 group-hover:border-brand-pink/20 rounded-2xl transition-all duration-300 pointer-events-none" />

                <div className="w-full space-y-4">
                  {/* Icon & Progress */}
                  <div className="flex items-center justify-between w-full">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:border-brand-pink/30 group-hover:scale-105 transition-all duration-300">
                      {skill.icon}
                    </div>
                    <span className="text-xs font-mono font-bold text-brand-pink/80 bg-brand-pink/5 px-2.5 py-1 rounded-full border border-brand-pink/10">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Info */}
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-brand-pink transition-colors duration-300">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-gray-400 font-light leading-relaxed h-[48px] overflow-hidden line-clamp-3">
                      {skill.desc}
                    </p>
                  </div>
                </div>

                {/* Progress Bar indicator */}
                <div className="w-full h-[3px] bg-white/5 rounded-full overflow-hidden mt-6">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3 }}
                    className="h-full bg-gradient-to-r from-brand-pink to-brand-purple rounded-full"
                  />
                </div>

              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
