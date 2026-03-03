import React, { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowUpRight, BarChart3, Globe, ShieldCheck, Zap, Activity, Users, Target, Menu, X } from "lucide-react";

const AgencyHero = () => {
  const component = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Refs for numbers to animate
  const dailyVolRef = useRef(null);
  const roasRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1 } });

      // Main Entry Animation
      tl.from(".nav-anim", { y: -20, opacity: 0, stagger: 0.1 })
        .from(".title-anim", { x: -50, opacity: 0, duration: 1.2 }, "-=0.6")
        .from(".card-anim", { scale: 0.9, opacity: 0, stagger: 0.1 }, "-=0.8")
        .from(".stats-anim", { y: 40, opacity: 0 }, "-=0.5");

      // GSAP Count-up Animation for Numbers
      const targets = [
        { ref: dailyVolRef, end: 120, suffix: "M+" },
        { ref: roasRef, end: 4.2, suffix: "x", isFloat: true }
      ];

      targets.forEach((obj) => {
        const cont = { val: 0 };
        gsap.to(cont, {
          val: obj.end,
          duration: 2,
          ease: "power3.out",
          delay: 1, // Start after main title begins
          onUpdate: () => {
            if (obj.ref.current) {
              obj.ref.current.innerText = obj.isFloat 
                ? cont.val.toFixed(1) + obj.suffix 
                : Math.floor(cont.val) + obj.suffix;
            }
          }
        });
      });
    }, component);
    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={component} 
      className="relative h-screen w-full bg-[#020408] text-white overflow-hidden flex flex-col font-sans"
    >
      {/* BACKGROUND DECOR */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] bg-blue-900/10 blur-[100px] rounded-full pointer-events-none" />

      {/* 1. NAVBAR */}
      <nav className="relative z-[200] h-20 flex justify-between items-center px-6 md:px-12 shrink-0 border-b border-white/5 bg-[#020408]/50 backdrop-blur-md">
        <div className="nav-anim flex items-center gap-2 font-black text-xl tracking-tighter cursor-pointer">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-sm not-italic">V</div>
          <span className="hidden sm:block uppercase">Velora Media Group</span>
        </div>
        
        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden md:flex gap-6">
            {['Expertise', 'Network', 'Results'].map(item => (
              <span key={item} className="nav-anim text-[10px] uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors cursor-pointer">
                {item}
              </span>
            ))}
          </div>
          {/* Ensure button has high z-index and forced visibility */}
          <button className=" relative z-[210] bg-white text-black px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all active:scale-95">
            Work with us
          </button>
          
          {/* Mobile Menu Icon */}
          <button 
            className="md:hidden text-white z-[210] nav-anim" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* 2. MOBILE MENU OVERLAY */}
      <div className={`fixed inset-0 z-[150] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-transform duration-500 ease-expo ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        {['Expertise', 'Network', 'Results'].map((item) => (
          <span key={item} className="text-4xl font-black uppercase tracking-tighter" onClick={() => setIsMenuOpen(false)}>
            {item}
          </span>
        ))}
      </div>

      {/* 3. MAIN CONTENT */}
      <main className="relative z-10 flex-grow flex flex-col lg:flex-row px-6 md:px-12 py-4 lg:py-0 overflow-hidden">
        
        {/* LEFT: HEADLINE */}
        <div className="flex-1 flex flex-col justify-center lg:pr-12">
          <div className="title-anim flex items-center gap-3 mb-6">
            <span className="h-[1px] w-10 bg-blue-600" />
            <span className="text-blue-500 text-[10px] font-black uppercase tracking-[0.4em]">Elite Performance</span>
          </div>
          <h1 className="title-anim text-[11vw] lg:text-[95px] font-black uppercase leading-[0.85] tracking-tighter mb-6">
            Global <span className="text-blue-600">Media</span><br />
            Acquisition<span className="text-white/20">.</span>
          </h1>
          <p className="title-anim text-neutral-400 text-sm md:text-lg max-w-md font-medium leading-relaxed">
            We engineer high-frequency growth systems for brands ready to dominate Tier-1 markets through data-led arbitrage.
          </p>
          
          <div className="title-anim hidden lg:flex gap-4 mt-8">
            <FeatureBadge icon={<ShieldCheck size={14}/>} text="Anti-Fraud Tech" />
            <FeatureBadge icon={<Zap size={14}/>} text="Instant Scaling" />
          </div>
        </div>

        {/* RIGHT: CARD INFORMATION AREA */}
        <div className="flex-1 flex flex-col justify-end items-end gap-4 pb-8 lg:pb-12">
          
          <div className="card-anim grid grid-cols-2 md:grid-cols-3 gap-2 w-full lg:w-auto">
            <MiniFolderCard icon={<Globe size={12} />} label="Geos" val="Tier 1-3" />
            <MiniFolderCard icon={<Activity size={12} />} label="Traffic" val="Live 24/7" />
            <div className="hidden md:block">
              <MiniFolderCard icon={<Users size={12} />} label="Clients" val="Fortune 500" />
            </div>
          </div>

          <div className="stats-anim w-full lg:max-w-md bg-white/[0.02] backdrop-blur-2xl border border-white/10 p-6 md:p-8 rounded-[2rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-3xl rounded-full" />
            
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/50 mb-1">Agency Profile</h3>
                <p className="text-xl font-bold tracking-tight">Core Capabilities</p>
              </div>
              <div className="flex items-center gap-2 bg-blue-600/10 px-3 py-1 rounded-full border border-blue-600/20">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest">Active Ops</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 relative z-10">
              {/* Daily Volume Animated */}
              <DataBlock icon={<Target className="text-blue-600" size={16}/>} label="Daily Volume" 
                val={<span ref={dailyVolRef}>0M+</span>} 
              />
              {/* ROAS Animated */}
              <DataBlock icon={<BarChart3 className="text-blue-600" size={16}/>} label="Avg ROAS" 
                val={<span ref={roasRef}>0.0x</span>} 
              />
              <DataBlock icon={<Zap className="text-blue-600" size={16}/>} label="Optimization" val="AI-Led" />
              <DataBlock icon={<ShieldCheck className="text-blue-600" size={16}/>} label="Compliance" val="100%" />
            </div>

            <button className="mt-8 w-full group relative overflow-hidden bg-white text-black py-4 rounded-2xl flex items-center justify-center gap-3 transition-all duration-500 hover:bg-blue-600 hover:text-white">
              <span className="text-[11px] font-black uppercase tracking-[0.2em] relative z-10">Start Scaling Now</span>
              <ArrowUpRight size={16} className="relative z-10 group-hover:rotate-45 transition-transform duration-300" />
            </button>
          </div>

        </div>
      </main>
    </div>
  );
};

/* --- SUB-COMPONENTS (Unchanged) --- */
const FeatureBadge = ({ icon, text }) => (
  <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
    <span className="text-blue-500">{icon}</span>
    <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">{text}</span>
  </div>
);

const MiniFolderCard = ({ icon, label, val }) => (
  <div className="group flex flex-col shrink-0">
    <div className="w-12 h-2 bg-white/5 rounded-t-lg ml-2 border-t border-x border-white/10 group-hover:bg-blue-600/20 transition-colors" />
    <div className="bg-white/5 border border-white/10 p-3 rounded-xl rounded-tl-none hover:border-blue-500/50 transition-all cursor-default">
      <div className="flex items-center gap-2 mb-1 opacity-50">
        {icon}
        <span className="text-[8px] uppercase font-black tracking-widest">{label}</span>
      </div>
      <div className="text-[11px] font-black text-white uppercase">{val}</div>
    </div>
  </div>
);

const DataBlock = ({ icon, label, val }) => (
  <div className="flex flex-col gap-1 hover:translate-x-1 transition-transform cursor-default">
    <div className="p-2 bg-white/5 w-fit rounded-lg mb-1">{icon}</div>
    <span className="text-[9px] uppercase font-bold text-neutral-500 tracking-wider">{label}</span>
    <span className="text-lg font-black text-white tracking-tighter">{val}</span>
  </div>
);

export default AgencyHero;