"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Compass } from "lucide-react";

export default function Education() {
  const educationList = [
    {
      year: "2023 - Present",
      degree: "Bachelor's in Biochemistry",
      institution: "COMSATS University",
      description: "Research-oriented academic journey with a focus on analytical studies and molecular sciences. Engaging in lab projects, biochemical pathways analysis, and scientific literature documentation.",
      icon: <GraduationCap className="text-brand-pink" size={26} />,
      details: ["Genetics & Molecular Biology", "Enzymology & Metabolism", "Bioanalytical Techniques", "Bioinformatics Focus"],
      borderColor: "group-hover:border-brand-pink/40",
      shadowColor: "group-hover:shadow-[0_0_30px_rgba(255,120,185,0.15)]",
      glowColor: "#ff78b9"
    },
    {
      year: "2021 - 2023",
      degree: "Intermediate in Pre-Medical (FSc)",
      institution: "Scholars College, Rawalpindi",
      description: "Rigid curriculum covering advanced biology, organic/inorganic chemistry, and basic laboratory techniques. Cultivated a deep passion for understanding biological pathways at the microscopic scale.",
      icon: <Award className="text-brand-purple" size={26} />,
      details: ["Organic Chemistry Foundations", "Human Physiology Studies", "Laboratory Basics", "Academic Excellence"],
      borderColor: "group-hover:border-brand-purple/40",
      shadowColor: "group-hover:shadow-[0_0_30px_rgba(192,132,252,0.15)]",
      glowColor: "#c084fc"
    },
    {
      year: "2019 - 2021",
      degree: "Matriculation in Science",
      institution: "CB IIT Campus, Rawalpindi",
      description: "Early academic foundations in chemistry, biology, and physics. Developed an initial curiosity for scientific inquiries and analytical methodologies that led to choosing biochemistry.",
      icon: <Compass className="text-rose-gold" size={26} />,
      details: ["General Science Foundations", "Practical Chemistry Basics", "Analytical Thinking Initiation", "Honors Grading"],
      borderColor: "group-hover:border-rose-gold/40",
      shadowColor: "group-hover:shadow-[0_0_30px_rgba(243,168,177,0.15)]",
      glowColor: "#f3a8b1"
    }
  ];

  return (
    <section 
      id="education" 
      className="min-h-screen relative flex items-center justify-center py-28 px-6 md:px-20 overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute top-[40%] right-[10%] w-[350px] h-[350px] bg-brand-pink/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] bg-brand-purple/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="flex flex-col items-center mb-24 space-y-3 text-center">
            <span className="text-xs font-semibold tracking-[0.3em] text-brand-pink uppercase font-mono">
              03 // Academic Path
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-brand-purple">
              Education Timeline.
            </h2>
            <div className="h-1 w-32 bg-gradient-to-r from-brand-pink to-brand-purple rounded-full"></div>
          </div>

          {/* Timeline Wrapper */}
          <div className="relative">
            
            {/* Central glowing vertical timeline line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-[1px] bg-gradient-to-b from-brand-pink via-brand-purple to-transparent opacity-30" />
            
            {/* Timeline Items */}
            <div className="space-y-16">
              {educationList.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: idx * 0.15 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center justify-between md:odd:flex-row-reverse group`}
                >
                  
                  {/* Timeline Glowing Node */}
                  <div 
                    className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-white bg-brand-dark z-20 transition-all duration-500 group-hover:scale-125"
                    style={{ 
                      borderColor: item.glowColor,
                      boxShadow: `0 0 12px ${item.glowColor}`
                    }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping" />
                  </div>

                  {/* Date Badge - Mobile positioning, then desktop alignment */}
                  <div className="ml-14 md:ml-0 md:w-[calc(50%-3rem)] flex md:justify-end md:group-odd:justify-start">
                    <span 
                      className="px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase border backdrop-blur-md mb-4 md:mb-0"
                      style={{ 
                        color: item.glowColor,
                        borderColor: `${item.glowColor}25`,
                        backgroundColor: `${item.glowColor}05`
                      }}
                    >
                      {item.year}
                    </span>
                  </div>

                  {/* Education Card */}
                  <div 
                    className={`ml-14 md:ml-0 w-[calc(100%-3.5rem)] md:w-[calc(50%-3rem)] glass-card p-8 rounded-3xl border border-white/5 transition-all duration-500 ${item.borderColor} ${item.shadowColor} relative overflow-hidden`}
                  >
                    {/* Corner gradient light */}
                    <div 
                      className="absolute -top-16 -right-16 w-32 h-32 rounded-full blur-2xl opacity-5 transition-opacity duration-500 group-hover:opacity-15 pointer-events-none"
                      style={{ backgroundColor: item.glowColor }}
                    />

                    <div className="flex gap-4 items-center mb-6">
                      <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-white/20 transition-all duration-300">
                        {item.icon}
                      </div>
                      <div className="text-left">
                        <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight leading-tight">
                          {item.degree}
                        </h3>
                        <span 
                          className="text-xs font-semibold tracking-wider uppercase font-mono mt-1 block"
                          style={{ color: item.glowColor }}
                        >
                          {item.institution}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-300 font-light text-sm md:text-base leading-relaxed mb-6 text-left">
                      {item.description}
                    </p>

                    {/* Focus details */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                      {item.details.map((detail, dIdx) => (
                        <span 
                          key={dIdx} 
                          className="px-3 py-1 rounded-lg text-[10px] font-mono font-medium bg-white/5 border border-white/10 text-gray-300"
                        >
                          {detail}
                        </span>
                      ))}
                    </div>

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
