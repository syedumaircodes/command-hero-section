"use client";

import React from "react";
import { Zap, Command, Sun, Layers, CircleDot } from "lucide-react";
// Ensure this package is installed: npm install @paper-design/shaders-react
import { GrainGradient } from "@paper-design/shaders-react";

// --- Sub-components ---

export function GradientBackground() {
  return (
    // Removed -z-10 to ensure it stays above the page background
    <div className="absolute inset-0 z-0">
      <GrainGradient
        style={{ height: "100%", width: "100%" }}
        colorBack="hsl(0, 0%, 0%)"
        softness={0.76}
        intensity={0.45}
        noise={0.1} // Added a tiny bit of noise to help visualize the texture
        shape="corners"
        offsetX={0}
        offsetY={0}
        scale={1}
        rotation={0}
        speed={1}
        colors={[
          "hsl(180, 100%, 50%)", // Pure Cyan
          "hsl(190, 100%, 45%)", // Bright Sky Blue/Cyan
          "hsl(165, 100%, 40%)", // Deep Aquamarine
        ]}
      />
    </div>
  );
}

const Logo: React.FC<{ label: string; icon: React.ReactNode }> = ({
  label,
  icon,
}) => (
  <div className="flex items-center gap-2 text-white/80 hover:text-white">
    {icon}
    <span className="text-sm font-bold tracking-tight">{label}</span>
  </div>
);

// --- Main Component ---

const ConductorHero: React.FC = () => {
  return (
    // Changed bg to a solid color to prevent transparency issues
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500 overflow-x-hidden">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto relative z-50">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 bg-white/10 rounded-md">
            <Command size={18} className="text-white" />
          </div>
          <span className="text-xl font-semibold tracking-tight">Command</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          <a href="#" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Pricing
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Blogs
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Contact
          </a>
        </div>

        <button className="bg-white text-black px-5 py-2 rounded-full text-md font-medium hover:bg-gray-200 transition-all">
          Book a Demo
        </button>
      </nav>

      {/* Hero Content */}
      <div className="pt-24 pb-16 text-center max-w-4xl mx-auto px-4 relative z-50">
        <span className="text-cyan-500 text-[10px] tracking-[0.2em] font-bold uppercase mb-4 block">
          AI AGENT ECOSYSTEM
        </span>
        <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] mb-6 tracking-tight">
          Build and deploy <br /> AI that works
        </h1>
        <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          The unified platform for teams to build and manage AI agents across
          every workflow
        </p>

        <div className="flex items-center justify-center gap-4">
          <button className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-200 transition-all shadow-lg">
            Book a Demo
          </button>
          <button className="bg-white/5 border border-white/10 text-white px-8 py-3 rounded-full font-medium hover:bg-white/10 transition-all">
            Start Building
          </button>
        </div>
      </div>

      {/* Gradient Display Section */}
      <div className="px-6 max-w-6xl mx-auto relative z-10">
        {/* We use a container with an explicit height and overflow hidden */}
        <div className="relative w-full h-[400px] md:h-[550px] rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(249,115,22,0.1)] bg-black">
          <GradientBackground />

          {/* Subtle vignette to make the edges blend better */}
          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.4)]" />
        </div>
      </div>

      {/* Logo Cloud Section */}
      <div className="py-24 px-8 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 relative z-50">
        <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">
          Trusted by 400+ leading companies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10 md:gap-14 grayscale  brightness-200">
          <Logo label="Shutterframe" icon={<CircleDot size={20} />} />
          <Logo label="Norse Star" icon={<Sun size={20} />} />
          <Logo label="Luminous" icon={<Layers size={20} />} />
          <Logo label="Magnolia" icon={<Zap size={20} />} />
        </div>
      </div>
    </div>
  );
};

export default ConductorHero;
