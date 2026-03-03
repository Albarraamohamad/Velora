import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowUpRight, BarChart3, Globe, ShieldCheck, Zap, Activity, Users, Target, Menu, X } from "lucide-react";

const AgencyHero = () => {
  const component = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const dailyVolRef = useRef(null);
  const roasRef = useRef(null);

  useEffect(() => {
    // Context handles cleanup automatically and scopes selectors
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ 
        defaults: { ease: "power3.out", duration: 0.8 } 
      });

      // Hardware accelerate the container
      gsap.set(".stats-anim, .card-anim, .title-anim", { force3D: true });

      tl.from(".nav-anim", { y: -10, opacity: 0, stagger: 0.05 })
        .from(".title-anim", { y: 20, opacity: 0, stagger: 0.1 }, "-=0.4")
        .from(".card-anim", { scale: 0.95, opacity: 0, stagger: 0.05 }, "-=0.5")
        .from(".stats-anim", { y: 30, opacity: 0 }, "-=0.3");

      // High-performance number counter
      const animateCount = (ref, end, suffix, isFloat) => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: end,
          duration: 1.5,
          delay: 1,
          ease: "none",
          onUpdate: () => {
            if (ref.current) {
              // textContent is faster than innerText (no layout reflow)
              ref.current.textContent = isFloat 
                ? obj.val.toFixed(1) + suffix 
                : Math.floor(obj.val) + suffix;
            }
          }
        });
      };

      animateCount(dailyVolRef, 120, "M+", false);
      animateCount(roasRef, 4.2, "x", true);
    }, component);

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={component} 
      className="relative h-[100dvh] w-full bg-[#020408] text-white overflow-hidden flex flex-col font-sans"
    >
      {/* PERFORMANCE FIX: Reduced blur radius and added will-change */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-blue-600/5 blur-[80px] rounded-full pointer-events-none will-change-transform" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-blue-900/5 blur-[60px] rounded-full pointer-events-none will-change-transform" />

      {/* 1. NAVBAR */}
      <nav className="relative z-[200] h-16 md:h-20 flex justify-between items-center px-6 md:px-12 shrink-0 border-b border-white/5 bg-[#020408]/60 backdrop-blur-md">
        <div className="nav-anim flex items-center gap-2 font-black text-lg md:text-xl tracking-tighter">
          <div className="w-7 h-7 bg-blue-600 rounded flex items-center justify-center text-xs">V</div>
          <span className="hidden sm:block uppercase">Velora Media Group</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex gap-6">
            {['Expertise', 'Network', 'Results'].map(item => (
              <span key={item} className="nav-anim text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors cursor-pointer">
                {item}
              </span>
            ))}
          </div>
          <button className="nav-anim bg-white text-black px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest active:scale-95 transition-transform">
            Work with us
          </button>
          
          <button 
            className="md:hidden text-white z-[210] p-1" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* 2. MOBILE MENU */}
      <div className={`fixed inset-0 z-[150] bg-[#020408] flex flex-col items-center justify-center gap-6 transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        {['Expertise', 'Network', 'Results'].map((item) => (
          <span key={item} className="text-3xl font-black uppercase tracking-tighter" onClick={() => setIsMenuOpen(false)}>
            {item}
          </span>
        ))}
      </div>

      {/* 3. MAIN CONTENT */}
      <main className="relative z-10 flex-grow flex flex-col lg:flex-row px-6 md:px-12 py-6 lg:py-0">
        
        <div className="flex-1 flex flex-col justify-center lg:pr-12">
          <div className="title-anim flex items-center gap-3 mb-4">
            <span className="h-[1px] w-8 bg-blue-600" />
            <span className="text-blue-500 text-[9px] font-black uppercase tracking-[0.3em]">Elite Performance</span>
          </div>
          <h1 className="title-anim text-[13vw] lg:text-[90px] font-black uppercase leading-[0.9] tracking-tighter mb-6">
            Global <span className="text-blue-600">Media</span><br />
            Acquisition<span className="text-white/20">.</span>
          </h1>
          <p className="title-anim text-neutral-400 text-sm md:text-base max-w-sm font-medium leading-relaxed">
            We engineer high-frequency growth systems for brands ready to dominate through data-led arbitrage.
          </p>
          
          <div className="title-anim hidden lg:flex gap-4 mt-8">
            <FeatureBadge icon={<ShieldCheck size={14}/>} text="Anti-Fraud Tech" />
            <FeatureBadge icon={<Zap size={14}/>} text="Instant Scaling" />
          </div>
        </div>

        {/* RIGHT: CARD AREA */}
        <div className="flex-1 flex flex-col justify-end items-end gap-4 pb-10 lg:pb-12 mt-8 lg:mt-0">
          
          <div className="card-anim grid grid-cols-2 md:grid-cols-3 gap-2 w-full lg:w-auto">
            <MiniFolderCard icon={<Globe size={12} />} label="Geos" val="Tier 1-3" />
            <MiniFolderCard icon={<Activity size={12} />} label="Traffic" val="Live 24/7" />
            <div className="hidden md:block">
              <MiniFolderCard icon={<Users size={12} />} label="Clients" val="Fortune 500" />
            </div>
          </div>

          {/* Performance: Added gpu-acceleration class and reduced complexity */}
          <div className="stats-anim w-full lg:max-w-md bg-white/[0.03] border border-white/10 p-6 md:p-8 rounded-[2rem] shadow-2xl transform-gpu will-change-transform">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Agency Profile</h3>
                <p className="text-lg font-bold tracking-tight">Core Capabilities</p>
              </div>
              <div className="flex items-center gap-2 bg-blue-600/10 px-2 py-1 rounded-full border border-blue-600/20">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[8px] font-black text-blue-500 uppercase tracking-widest">Active Ops</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-6">
              <DataBlock icon={<Target className="text-blue-600" size={16}/>} label="Daily Volume" 
                val={<span ref={dailyVolRef}>0M+</span>} 
              />
              <DataBlock icon={<BarChart3 className="text-blue-600" size={16}/>} label="Avg ROAS" 
                val={<span ref={roasRef}>0.0x</span>} 
              />
              <DataBlock icon={<Zap className="text-blue-600" size={16}/>} label="Optimization" val="AI-Led" />
              <DataBlock icon={<ShieldCheck className="text-blue-600" size={16}/>} label="Compliance" val="100%" />
            </div>

            <button className="mt-8 w-full group relative bg-white text-black py-4 rounded-xl flex items-center justify-center gap-2 transition-colors hover:bg-blue-600 hover:text-white">
              <span className="text-[10px] font-black uppercase tracking-widest">Start Scaling Now</span>
              <ArrowUpRight size={14} className="group-hover:rotate-45 transition-transform" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

/* --- SUB-COMPONENTS (Simplified for speed) --- */
const FeatureBadge = ({ icon, text }) => (
  <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
    <span className="text-blue-500">{icon}</span>
    <span className="text-[9px] font-bold uppercase tracking-wider text-neutral-400">{text}</span>
  </div>
);

const MiniFolderCard = ({ icon, label, val }) => (
  <div className="flex flex-col">
    <div className="w-10 h-1.5 bg-white/5 rounded-t-lg ml-2 border-t border-x border-white/10" />
    <div className="bg-white/5 border border-white/10 p-3 rounded-xl rounded-tl-none">
      <div className="flex items-center gap-2 mb-1 opacity-40">
        {icon}
        <span className="text-[7px] uppercase font-black tracking-widest">{label}</span>
      </div>
      <div className="text-[10px] font-black text-white uppercase">{val}</div>
    </div>
  </div>
);

const DataBlock = ({ icon, label, val }) => (
  <div className="flex flex-col gap-1">
    <div className="p-1.5 bg-white/5 w-fit rounded-lg mb-0.5">{icon}</div>
    <span className="text-[8px] uppercase font-bold text-neutral-500 tracking-wider">{label}</span>
    <span className="text-base font-black text-white tracking-tighter">{val}</span>
  </div>
);

export default AgencyHero;