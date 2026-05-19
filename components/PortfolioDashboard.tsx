"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Microscope, BarChart3, LineChart, Cpu, Search, Activity } from "lucide-react";

export default function PortfolioDashboard() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      title: "Analysis of Fermented Drinks and Their Health Benefits",
      category: "papers",
      categoryLabel: "Final Research",
      description: "Investigating the biochemical composition of various fermented beverages, detailing their probiotic properties, metabolic impacts, and systemic health benefits.",
      icon: <FileText className="text-brand-pink" size={24} />,
      metrics: { completeness: "100%", method: "Biochemical Assay & Review", date: "Q2 2026" },
      glow: "from-brand-pink/20 to-pink-500/0",
      accentColor: "#ff78b9"
    },
    {
      title: "Quantifying Protein Folding Dynamics",
      category: "reports",
      categoryLabel: "Scientific Report",
      description: "Laboratory study on structural conformations of globular proteins under variable thermodynamic and pH conditions.",
      icon: <Activity className="text-brand-purple" size={24} />,
      metrics: { completeness: "100%", method: "UV-Vis Analysis", date: "Q4 2025" },
      glow: "from-brand-purple/20 to-purple-500/0",
      accentColor: "#c084fc"
    },
    {
      title: "Biochemical Diagnostics in Hereditary Diseases",
      category: "cases",
      categoryLabel: "Academic Case Study",
      description: "Comparative genomic study analyzing point mutations and corresponding metabolic disruptions in genetic diseases.",
      icon: <Search className="text-rose-gold" size={24} />,
      metrics: { completeness: "95%", method: "Literature Meta-analysis", date: "Q2 2025" },
      glow: "from-rose-gold/20 to-orange-500/0",
      accentColor: "#f3a8b1"
    },
    {
      title: "Chromatographic Separations of Bioactive Compounds",
      category: "lab",
      categoryLabel: "Laboratory Work",
      description: "Surgical isolation and concentration estimation of plant-based secondary metabolites using thin-layer chromatography (TLC).",
      icon: <Microscope className="text-brand-pink" size={24} />,
      metrics: { completeness: "100%", method: "Chromatographic Isolation", date: "Q3 2025" },
      glow: "from-brand-pink/20 to-pink-500/0",
      accentColor: "#ff78b9"
    },
    {
      title: "Bioinformatics Modelling of Genomic Sequences",
      category: "presentations",
      categoryLabel: "Research Presentation",
      description: "Structural modeling and alignment profiling of bacterial DNA sequences using automated bioinformatics tools.",
      icon: <Cpu className="text-brand-purple" size={24} />,
      metrics: { completeness: "90%", method: "Sequence Alignment (BLAST)", date: "Q1 2025" },
      glow: "from-brand-purple/20 to-purple-500/0",
      accentColor: "#c084fc"
    },
    {
      title: "Qualitative Assay Analysis of Serum Lipids",
      category: "analysis",
      categoryLabel: "Scientific Analysis",
      description: "Colorimetric quantitative determination of macromolecular concentration profiles in mammalian fluid models.",
      icon: <BarChart3 className="text-rose-gold" size={24} />,
      metrics: { completeness: "96%", method: "Colorimetric Assay", date: "Q2 2025" },
      glow: "from-rose-gold/20 to-orange-500/0",
      accentColor: "#f3a8b1"
    }
  ];

  const categories = [
    { id: "all", label: "All Works" },
    { id: "papers", label: "Papers & Reports" },
    { id: "lab", label: "Laboratory" },
    { id: "cases", label: "Case Studies & Analysis" },
  ];

  const getFilteredProjects = () => {
    if (filter === "all") return projects;
    if (filter === "papers") return projects.filter(p => p.category === "papers" || p.category === "reports");
    if (filter === "lab") return projects.filter(p => p.category === "lab" || p.category === "presentations");
    if (filter === "cases") return projects.filter(p => p.category === "cases" || p.category === "analysis");
    return projects;
  };

  const filtered = getFilteredProjects();

  return (
    <section 
      id="research" 
      className="min-h-screen relative flex items-center justify-center py-28 px-6 md:px-20 overflow-hidden"
    >
      {/* Lights background */}
      <div className="absolute top-[20%] left-[10%] w-[380px] h-[380px] bg-brand-pink/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[380px] h-[380px] bg-brand-purple/5 rounded-full blur-[130px] pointer-events-none" />
      
      {/* Grid lines */}
      <div className="absolute inset-0 scientific-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="flex flex-col items-center mb-16 space-y-3 text-center">
            <span className="text-xs font-semibold tracking-[0.3em] text-brand-pink uppercase font-mono">
              04 // Scientific Catalog
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-brand-purple">
              Research & Portfolio.
            </h2>
            <div className="h-1 w-32 bg-gradient-to-r from-brand-pink to-brand-purple rounded-full"></div>
          </div>

          {/* Interactive Console Navigation tabs */}
          <div className="flex justify-center mb-14">
            <div className="p-1 rounded-full glass-panel border border-white/5 flex items-center flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  className={`relative px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                    filter === cat.id ? "text-brand-dark font-bold" : "text-gray-400 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{cat.label}</span>
                  {filter === cat.id && (
                    <motion.span
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-brand-pink to-brand-purple rounded-full shadow-[0_0_15px_rgba(255,120,185,0.4)]"
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Catalog grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((proj, idx) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 30 }}
                  transition={{ duration: 0.4 }}
                  key={proj.title}
                  className="group relative glass-card p-8 rounded-3xl border border-white/5 flex flex-col justify-between h-full hover:shadow-[0_15px_35px_rgba(255,120,185,0.08)] overflow-hidden"
                >
                  
                  {/* Glowing Laser/Scanline animation */}
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-pink to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-[slide_3s_linear_infinite] pointer-events-none" />

                  {/* Visual Glow Layer */}
                  <div className={`absolute inset-0 bg-gradient-to-b ${proj.glow} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none rounded-3xl`} />

                  <div>
                    {/* Top lab tags */}
                    <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/5">
                      <span className="text-[10px] font-mono tracking-widest text-brand-pink uppercase px-2 py-0.5 rounded bg-brand-pink/5 border border-brand-pink/10">
                        {proj.categoryLabel}
                      </span>
                      <span className="text-[9px] text-gray-400 font-mono">
                        SYS: 0x{idx}AB4
                      </span>
                    </div>

                    {/* Header */}
                    <div className="flex gap-4 items-start mb-6">
                      <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-brand-pink/30 group-hover:scale-105 transition-all duration-300 shrink-0">
                        {proj.icon}
                      </div>
                      <h3 className="text-xl font-bold text-white tracking-tight leading-snug group-hover:text-brand-pink transition-colors duration-300 text-left">
                        {proj.title}
                      </h3>
                    </div>

                    {/* Desc */}
                    <p className="text-gray-300 font-light text-sm md:text-base leading-relaxed text-left mb-8">
                      {proj.description}
                    </p>
                  </div>

                  {/* Telemetry/Metrics Panel */}
                  <div className="bg-black/20 rounded-2xl p-4 border border-white/5 text-[10px] font-mono space-y-2 mt-auto">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 uppercase tracking-wider">Methodology:</span>
                      <span className="text-white font-medium">{proj.metrics.method}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 uppercase tracking-wider">Date/Epoch:</span>
                      <span className="text-white font-medium">{proj.metrics.date}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 uppercase tracking-wider">Analysis Score:</span>
                      <span className="text-brand-pink font-bold">{proj.metrics.completeness}</span>
                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
