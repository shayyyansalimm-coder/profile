"use client";

import Navbar from "@/components/Navbar";
import MolecularCanvas from "@/components/MolecularCanvas";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import PortfolioDashboard from "@/components/PortfolioDashboard";
import Hobbies from "@/components/Hobbies";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-brand-dark text-foreground flex flex-col font-sans">
      
      {/* Interactive Background Canvas */}
      <MolecularCanvas />
      
      {/* Navigation bar */}
      <Navbar />

      {/* Structured Sections Page Flow */}
      <main className="relative w-full z-10 flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Education />
        <PortfolioDashboard />
        <Hobbies />
        <Contact />
      </main>

      {/* Footnote Branding details */}
      <Footer />

    </div>
  );
}
