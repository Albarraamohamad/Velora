import React, { useLayoutEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiTrendingUp, FiArrowUpRight, FiSearch, FiTarget, FiZap, FiActivity, FiGlobe } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const Results = () => {
  const sectionRef = useRef(null);
  
  const stats = [
    { label: "Revenue Scaled", value: 20, suffix: "M+", ref: useRef(null) },
    { label: "Avg Client ROAS", value: 10, suffix: "X", ref: useRef(null) },
    { label: "Sales Growth", value: 39, suffix: "%", ref: useRef(null) },
    { label: "CPA Efficiency", value: 32, suffix: "%", ref: useRef(null) }
  ];

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Optimized Count-up (Using textContent + Force3D)
      stats.forEach((stat) => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: stat.value,
          duration: 2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          },
          onUpdate: () => {
            if (stat.ref.current) {
              // PERFORMANCE FIX: textContent is faster than innerText
              stat.ref.current.textContent = Math.floor(obj.val) + stat.suffix;
            }
          }
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full bg-[#020408] py-24 text-white overflow-hidden block transform-gpu"
    >
      {/* 1. LAYERED BACKGROUNDS - Optimized Blur */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-50">
        <div className="absolute top-[10%] left-[-5%] w-[300px] h-[300px] bg-blue-600/10 blur-[80px] rounded-full will-change-transform" />
        <div className="absolute bottom-[10%] right-[-5%] w-[300px] h-[300px] bg-blue-900/10 blur-[100px] rounded-full will-change-transform" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* 2. HEADER AREA */}
        <div className="flex flex-col items-start gap-4 mb-20 text-left">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-12 bg-blue-600" />
            <span className="text-blue-500 text-[10px] font-black uppercase tracking-[0.6em]">System Audit</span>
          </div>
          <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-[0.8] mb-4">
            Results <br/> 
            <span className="text-transparent" style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.15)" }}>In Action</span>
          </h2>
          <p className="text-zinc-500 max-w-lg text-sm md:text-base font-medium leading-relaxed">
            High-Velocity scale achieved through proprietary tracking nodes delivering optimized conversion paths.
          </p>
        </div>

        {/* 3. TOP STATS STRIP */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 mb-32 border-b border-white/5 pb-20">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-start group">
              <span ref={stat.ref} className="text-6xl md:text-8xl font-black tracking-tighter mb-2 group-hover:text-blue-600 transition-colors duration-500 will-change-transform">
                0
              </span>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 4. DASHBOARD GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* THE "HIGH-VELOCITY SCALE" RECTANGLE */}
          <div className="lg:col-span-8 bg-[#07090e] border border-white/10 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden min-h-[520px] flex flex-col justify-between shadow-2xl transform-gpu">
            
            {/* Visual Design Elements - Optimized Grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
            
            {/* PERFORMANCE FIX: Pure CSS Scanning Line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_15px_#3b82f6] z-20 animate-scan" />

            {/* Rectangle Header */}
            <div className="relative z-30 flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-blue-600/10 rounded-2xl border border-blue-600/20">
                    <FiTrendingUp className="text-blue-500 text-2xl" />
                </div>
                <div>
                    <h3 className="text-3xl font-black uppercase tracking-tighter italic leading-none">High-Velocity Scale</h3>
                    <p className="text-blue-500 text-[10px] font-black uppercase tracking-widest mt-1">Node: 099-ALPHA</p>
                </div>
              </div>
            </div>

            {/* ANALYTICS BARS */}
            <div className="relative z-30 h-64 flex items-end gap-2 md:gap-4 w-full px-2">
              {[40, 65, 50, 85, 70, 100, 90, 115, 95, 130, 110, 140].map((h, i) => (
                <div key={i} className="flex-1 h-full flex flex-col justify-end group relative">
                  <motion.div 
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(h / 140) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.03, duration: 0.8, ease: "circOut" }}
                    className="w-full bg-gradient-to-t from-blue-600/80 to-blue-400 rounded-t-sm group-hover:from-blue-400 transition-all cursor-crosshair will-change-[height]"
                  />
                </div>
              ))}
            </div>

            <div className="relative z-30 mt-10 pt-8 border-t border-white/5 flex flex-wrap gap-8">
                <MiniMetric icon={<FiGlobe />} label="Global Reach" val="99.9%" />
                <MiniMetric icon={<FiActivity />} label="Uptime" val="2ms" />
            </div>
          </div>

          {/* SIDE CARDS */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-blue-600 p-10 rounded-[2.5rem] flex-1 flex flex-col justify-between group relative overflow-hidden shadow-2xl transform-gpu">
                <FiTarget className="text-black/10 text-9xl absolute -right-6 -top-6 rotate-12 group-hover:rotate-45 transition-transform duration-700" />
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-black/50">Emerging Markets</p>
                <div>
                    <p className="text-7xl font-black tracking-tighter text-black leading-none">+4.0K%</p>
                    <p className="text-[11px] font-black text-black/80 uppercase tracking-tighter italic mt-2">Conversion Lift</p>
                </div>
            </div>

            <div className="bg-white/[0.02] border border-white/10 p-10 rounded-[2.5rem] flex-1 flex flex-col justify-center transform-gpu">
                <h4 className="text-2xl font-black uppercase tracking-tighter italic leading-none mb-6">Unified Arbitrage</h4>
                <div className="space-y-4">
                    <ProgressBar label="Attribution" width="94%" color="bg-blue-600" />
                    <ProgressBar label="Efficiency" width="82%" color="bg-blue-400" />
                </div>
            </div>
          </div>
        </div>

        {/* 6. TABLE AUDIT LOG - Scroll Optimized */}
        <div className="mt-8 bg-white/[0.01] border border-white/5 rounded-[3rem] p-6 md:p-12 overflow-x-auto scrollbar-hide">
             <table className="w-full min-w-[700px] text-left border-separate border-spacing-y-4">
                <thead>
                    <tr className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">
                        <th className="px-6 pb-2">Media Spend</th>
                        <th className="px-6 pb-2">Purchases</th>
                        <th className="px-6 pb-2">Value</th>
                        <th className="px-6 pb-2">ROAS</th>
                    </tr>
                </thead>
                <tbody>
                    {[
                        { s: "75,943", p: "295", v: "547,166", r: "7.20" },
                        { s: "97,483", p: "421", v: "750,999", r: "7.70" },
                    ].map((row, i) => (
                        <tr key={i} className="group">
                            <td className="px-6 py-6 bg-white/[0.02] rounded-l-3xl border-y border-l border-white/5 font-mono text-zinc-500">EGP {row.s}</td>
                            <td className="px-6 py-6 bg-white/[0.02] border-y border-white/5 font-black text-xl tracking-tighter">{row.p}</td>
                            <td className="px-6 py-6 bg-white/[0.02] border-y border-white/5 font-black text-blue-500 text-xl tracking-tighter">EGP {row.v}</td>
                            <td className="px-6 py-6 bg-white/[0.02] rounded-r-3xl border-y border-r border-white/5">
                                <span className="px-4 py-2 bg-blue-600/10 border border-blue-600/30 text-blue-500 rounded-xl font-black text-[10px] uppercase">{row.r}x</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
             </table>
        </div>
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(0, 520px, 0); }
        }
        .animate-scan {
          animation: scan 4s linear infinite alternate;
          will-change: transform;
        }
      `}</style>
    </section>
  );
};

/* --- MINI COMPONENTS --- */

const MiniMetric = ({ icon, label, val }) => (
    <div className="flex items-center gap-4">
        <div className="text-blue-500 text-xl">{icon}</div>
        <div>
            <p className="text-[9px] font-black uppercase tracking-widest text-zinc-600 mb-1">{label}</p>
            <p className="text-sm font-bold uppercase">{val}</p>
        </div>
    </div>
);

const ProgressBar = ({ label, width, color }) => (
    <div className="space-y-2">
        <div className="flex justify-between text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">
            <span>{label}</span>
            <span>{width}</span>
        </div>
        <div className="h-[4px] w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "expoOut" }}
                className={`h-full ${color} will-change-[width]`} 
            />
        </div>
    </div>
);

export default Results;