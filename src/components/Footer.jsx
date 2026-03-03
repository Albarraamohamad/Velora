import React, { useLayoutEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowUpRight, FiGithub, FiTwitter, FiLinkedin, FiInstagram, FiGlobe } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const KineticFooter = () => {
  const footerRef = useRef(null);
  const bigTextRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Optimized Parallax with GPU acceleration
      gsap.fromTo(bigTextRef.current, 
        { yPercent: 30, opacity: 0 },
        { 
          yPercent: -30, 
          opacity: 0.05, 
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 1.5,
          }
        }
      );
    }, footerRef);
    return () => ctx.revert();
  }, []);

  const footerLinks = [
    { title: "Navigation", links: ["Infrastructure", "Authority Ledger", "Security", "Case Studies"] },
    { title: "Protocol", links: ["Privacy Policy", "Terms of Service", "Cookie Audit", "SLA"] },
    { title: "Social Node", links: ["LinkedIn", "Twitter/X", "GitHub", "Instagram"] }
  ];

  return (
    <footer 
      ref={footerRef} 
      className="relative min-h-screen w-full bg-[#020408] text-white flex flex-col overflow-hidden border-t border-white/5 transform-gpu"
    >
      {/* DATA GRID BACKGROUND */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#fff 0.8px, transparent 0.8px)', backgroundSize: '50px 50px' }} 
      />

      {/* 1. TOP SECTION */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pt-24 md:pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* BRAND COLUMN */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center font-black text-xl shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                V
              </div>
              <span className="text-3xl font-black uppercase tracking-tighter">Velora Media</span>
            </div>
            <p className="text-zinc-500 text-lg max-w-sm font-medium leading-relaxed mb-10">
              Deploying high-velocity infrastructure for the next generation of digital authority.
            </p>
            <div className="flex gap-4">
              {[FiGithub, FiTwitter, FiLinkedin, FiInstagram].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-all duration-500 group">
                  <Icon className="text-zinc-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* LINKS COLUMNS */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            {footerLinks.map((group, i) => (
              <div key={i}>
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 mb-8">{group.title}</h4>
                <ul className="space-y-5">
                  {group.links.map((link, j) => (
                    <li key={j}>
                      <a href="#" className="text-zinc-400 hover:text-white transition-all flex items-center gap-2 group text-[11px] font-black uppercase tracking-[0.2em]">
                        {link} 
                        <FiArrowUpRight className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. KINETIC TEXT (PARALLAX) */}
      <div className="flex-grow flex items-center justify-center pointer-events-none select-none overflow-hidden py-20">
        <h2 
          ref={bigTextRef}
          className="text-[15vw] font-black uppercase tracking-tighter leading-none text-white/[0.02] whitespace-nowrap will-change-transform"
        >
          VELORA MEDIA
        </h2>
      </div>

      {/* 3. BASELINE SECTION */}
      <div className="relative z-10 w-full px-6 pb-12 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 pt-12 border-t border-white/5">
          
          <div className="flex items-center gap-8 order-2 md:order-1">
            <span className="text-[9px] font-black text-zinc-700 uppercase tracking-[0.3em]">© 2026 VELORA NODES</span>
            <div className="flex items-center gap-2 px-3 py-1 bg-white/[0.02] border border-white/5 rounded-full">
              <FiGlobe className="text-blue-500 text-[10px]" />
              <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Global Ops Node</span>
            </div>
          </div>
          
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex flex-col items-center gap-3 order-1 md:order-2"
          >
            <div className="w-[1px] h-14 bg-zinc-800 rounded-full overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-full bg-blue-600 -translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-expo" />
            </div>
            <span className="text-[9px] font-black text-zinc-500 uppercase tracking-[0.5em] group-hover:text-blue-500 transition-colors duration-500">Back to Core</span>
          </button>

          <div className="hidden md:flex items-center gap-6 order-3">
             <div className="flex flex-col items-end">
                <span className="text-[8px] font-black text-zinc-700 uppercase tracking-widest mb-1">Infrastructure Status</span>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                  <span className="text-[10px] font-black text-blue-500 uppercase tracking-tighter italic">2ms // Fully Optimized</span>
                </div>
             </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default KineticFooter;