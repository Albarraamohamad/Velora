import React, { useLayoutEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowUpRight, FiGithub, FiTwitter, FiLinkedin, FiInstagram, FiCpu, FiGlobe } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const KineticFooter = () => {
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(".big-text", 
        { y: 50, opacity: 0 },
        { 
          y: -50, 
          opacity: 1, 
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 1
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
      className="relative min-h-screen w-full bg-[#020408] text-white flex flex-col overflow-hidden border-t border-white/5"
    >
      {/* BACKGROUND DATA GRID */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />

      {/* 1. TOP SECTION (Flexible height) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pt-20 md:pt-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* BRAND COLUMN */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                V
              </div>
              <span className="text-2xl font-black uppercase tracking-tighter">Velora Media</span>
            </div>
            <p className="text-zinc-500 text-lg max-w-sm font-medium leading-relaxed">
              Deploying high-velocity infrastructure for the next generation of digital authority.
            </p>
            <div className="flex gap-4 mt-8">
              {[FiGithub, FiTwitter, FiLinkedin, FiInstagram].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-all group">
                  <Icon className="text-zinc-500 group-hover:text-black transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* LINKS COLUMNS */}
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            {footerLinks.map((group, i) => (
              <div key={i}>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500 mb-6">{group.title}</h4>
                <ul className="space-y-4">
                  {group.links.map((link, j) => (
                    <li key={j}>
                      <a href="#" className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2 group text-sm font-bold uppercase tracking-widest">
                        {link} <FiArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. MIDDLE SECTION (Pushes the bottom section down) */}
      <div className="flex-grow flex items-center justify-center min-h-[300px] pointer-events-none select-none overflow-hidden">
        <h2 className="big-text text-[13vw] font-black uppercase tracking-tighter leading-none text-white/[0.03] whitespace-nowrap">
          VELORA MEDIA
        </h2>
      </div>

      {/* 3. BOTTOM SECTION (Fixed at base) */}
      <div className="relative z-10 w-full px-6 pb-10 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 pt-10 border-t border-white/5">
          <div className="flex items-center gap-6 order-2 md:order-1">
            <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">© 2026 Bit PI Node</span>
            <div className="flex items-center gap-2">
              <FiGlobe className="text-blue-500 text-xs" />
              <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Global Ops Node</span>
            </div>
          </div>
          
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex flex-col items-center gap-2 order-1 md:order-2"
          >
            <div className="w-1 h-12 bg-zinc-800 rounded-full overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-full bg-blue-600 -translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </div>
            <span className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.4em]">Back to Core</span>
          </button>

          <div className="hidden md:flex gap-4 order-3">
             <div className="flex flex-col items-end">
                <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Server Latency</span>
                <span className="text-xs font-black text-blue-500">2ms // Optimized</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default KineticFooter;