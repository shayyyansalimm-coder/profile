"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section 
      id="contact" 
      className="min-h-screen relative flex items-center justify-center py-28 px-6 md:px-20 overflow-hidden"
    >
      {/* Background neon glows */}
      <div className="absolute top-[30%] left-[10%] w-[350px] h-[350px] bg-brand-pink/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[380px] h-[380px] bg-brand-purple/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Grid structure background */}
      <div className="absolute inset-0 scientific-grid opacity-20 pointer-events-none" />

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
              06 // Transmission
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-100 to-brand-purple">
              Get in Touch.
            </h2>
            <div className="h-1 w-32 bg-gradient-to-r from-brand-pink to-brand-purple rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Column - Contact Details */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
              
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  Let's Connect.
                </h3>
                <p className="text-gray-300 font-light text-base leading-relaxed">
                  I am always open to discussing academic research, biochemistry innovations, laboratory collaborations, or professional opportunities. Drop a message or find me on socials!
                </p>
              </div>

              {/* Data parameters / Contact info */}
              <div className="space-y-4">
                
                {/* Email card */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-pink/20 transition-all duration-300">
                  <div className="p-3 bg-brand-pink/5 rounded-xl border border-brand-pink/20">
                    <Mail className="w-5 h-5 text-brand-pink animate-pulse" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Email Node</div>
                    <a href="mailto:Samrahhh786@gmail.com" className="text-sm font-semibold text-white hover:text-brand-pink transition-colors">
                      Samrahhh786@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone card */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-rose-gold/20 transition-all duration-300">
                  <div className="p-3 bg-rose-gold/5 rounded-xl border border-rose-gold/20">
                    <Phone className="w-5 h-5 text-rose-gold" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Phone Link</div>
                    <a href="tel:+923185722291" className="text-sm font-semibold text-white hover:text-rose-gold transition-colors">
                      +92 318 5722291
                    </a>
                  </div>
                </div>

                {/* Location card */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-purple/20 transition-all duration-300">
                  <div className="p-3 bg-brand-purple/5 rounded-xl border border-brand-purple/20">
                    <MapPin className="w-5 h-5 text-brand-purple" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Base Coordinates</div>
                    <div className="text-sm font-semibold text-white">
                      Rawalpindi • Lahore, Pakistan
                    </div>
                  </div>
                </div>

              </div>

              {/* Social Channels */}
              <div className="space-y-3">
                <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Connect channels</div>
                <div className="flex gap-4">
                  
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="p-3.5 rounded-full bg-white/5 border border-white/10 hover:border-brand-pink/50 text-gray-300 hover:text-brand-pink hover:-translate-y-1 transition-all duration-300"
                    aria-label="LinkedIn"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>

                  <a 
                    href="https://instagram.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="p-3.5 rounded-full bg-white/5 border border-white/10 hover:border-brand-purple/50 text-gray-300 hover:text-brand-purple hover:-translate-y-1 transition-all duration-300"
                    aria-label="Instagram"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>

                </div>
              </div>

            </div>

            {/* Right Column - Submission Form */}
            <div className="lg:col-span-7">
              <div className="glass-panel p-8 md:p-10 rounded-3xl border border-brand-pink/10 relative h-full">
                
                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-full space-y-6 py-12"
                  >
                    <CheckCircle2 className="w-16 h-16 text-emerald-400 animate-pulse" />
                    <div className="text-center space-y-2">
                      <h3 className="text-2xl font-bold text-white">Transmission Successful</h3>
                      <p className="text-sm text-gray-400 max-w-sm mx-auto">
                        Your message has been encoded and dispatched. Samra will establish contact shortly.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 h-full flex flex-col justify-between">
                    <div className="space-y-6">
                      
                      {/* Name input */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2 text-left">
                          <label className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">Sender Name</label>
                          <input 
                            type="text" 
                            required
                            value={formState.name}
                            onChange={(e) => setFormState({...formState, name: e.target.value})}
                            placeholder="Enter your name" 
                            className="w-full px-5 py-3 rounded-2xl glass-input border border-white/5 text-sm"
                          />
                        </div>

                        {/* Email input */}
                        <div className="space-y-2 text-left">
                          <label className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">Sender Email</label>
                          <input 
                            type="email" 
                            required
                            value={formState.email}
                            onChange={(e) => setFormState({...formState, email: e.target.value})}
                            placeholder="Enter your email address" 
                            className="w-full px-5 py-3 rounded-2xl glass-input border border-white/5 text-sm"
                          />
                        </div>
                      </div>

                      {/* Subject input */}
                      <div className="space-y-2 text-left">
                        <label className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">Message Subject</label>
                        <input 
                          type="text" 
                          required
                          value={formState.subject}
                          onChange={(e) => setFormState({...formState, subject: e.target.value})}
                          placeholder="What is this regarding?" 
                          className="w-full px-5 py-3 rounded-2xl glass-input border border-white/5 text-sm"
                        />
                      </div>

                      {/* Message body input */}
                      <div className="space-y-2 text-left">
                        <label className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">Transmission Content</label>
                        <textarea 
                          rows={5}
                          required
                          value={formState.message}
                          onChange={(e) => setFormState({...formState, message: e.target.value})}
                          placeholder="Type your message here..." 
                          className="w-full px-5 py-4 rounded-3xl glass-input border border-white/5 text-sm resize-none"
                        />
                      </div>

                    </div>

                    {/* Submit action */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-6 py-4 rounded-2xl bg-gradient-to-r from-brand-pink to-brand-purple hover:shadow-[0_0_25px_rgba(255,120,185,0.35)] transition-all duration-300 text-brand-dark font-bold tracking-wider uppercase text-sm flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 rounded-full border-2 border-brand-dark border-t-transparent animate-spin" />
                          <span>Encoding transmission...</span>
                        </>
                      ) : (
                        <>
                          <span>Transmit Message</span>
                          <Send className="w-4 h-4 text-brand-dark" />
                        </>
                      )}
                    </button>

                  </form>
                )}

              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
