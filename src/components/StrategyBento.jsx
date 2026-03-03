import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiGlobe, FiZap, FiActivity, FiShield, FiArrowRight } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const StrategyBento = () => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".bento-item", {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-[#020408] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* SECTION HEADER */}
        <div className="mb-16">
          <h4 className="text-blue-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-4">Core Capabilities</h4>
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
            Architecting <span className="text-zinc-700">The Future</span>
          </h2>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-full">
          
          {/* 1. MAIN CAPABILITY (Large Card) */}
          <div className="bento-item md:col-span-8 bg-[#0a0c12] border border-white/5 rounded-[2rem] p-8 md:p-12 relative overflow-hidden group">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <FiGlobe className="text-blue-500 text-3xl mb-6" />
                <h3 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4">
                  Global Edge <br/> Deployment
                </h3>
                <p className="text-zinc-500 max-w-sm text-lg font-medium">
                  We deploy proprietary nodes in over 40+ Tier-1 data centers globally, ensuring sub-10ms latency for all clients.
                </p>
              </div>
              <button className="mt-12 flex items-center gap-2 text-white font-bold uppercase tracking-widest text-xs group-hover:text-blue-500 transition-colors">
                Explore Nodes <FiArrowRight />
              </button>
            </div>
            {/* Visual Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[80px] rounded-full -mr-20 -mt-20 group-hover:bg-blue-600/20 transition-all" />
          </div>

          {/* 2. SPEED CARD */}
          <div className="bento-item md:col-span-4 bg-blue-600 rounded-[2rem] p-8 flex flex-col justify-between hover:scale-[0.98] transition-transform cursor-pointer">
            <FiZap className="text-black text-4xl" />
            <div>
              <h3 className="text-2xl font-black text-black uppercase tracking-tighter leading-none mb-2">High Velocity <br/> Systems</h3>
              <p className="text-black/60 text-sm font-bold">Standardized 2.5x speed increase across all legacy migrations.</p>
            </div>
          </div>

          {/* 3. ACTIVITY CARD */}
          <div className="bento-item md:col-span-4 bg-[#0a0c12] border border-white/5 rounded-[2rem] p-8 flex flex-col justify-between group">
            <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
               <div className="w-2/3 h-full bg-blue-500 animate-[marquee_3s_linear_infinite]" />
            </div>
            <div className="mt-10">
              <FiActivity className="text-zinc-400 mb-4" />
              <h3 className="text-xl font-bold text-white uppercase tracking-tight">Real-Time Audits</h3>
              <p className="text-zinc-500 text-sm mt-2">Continuous health monitoring via our proprietary Ledger protocol.</p>
            </div>
          </div>

          {/* 4. SECURITY CARD */}
          <div className="bento-item md:col-span-8 bg-[#0a0c12] border border-white/5 rounded-[2rem] p-8 md:p-12 relative overflow-hidden group">
             <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                   <FiShield className="text-blue-500 text-4xl" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter mb-2">Immutable Security Nodes</h3>
                  <p className="text-zinc-500 font-medium">Zero-trust architecture built into the foundation of every deployment. Encrypted at the hardware level.</p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StrategyBento;