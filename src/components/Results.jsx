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
      // 1. Stats Count-up Logic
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
              stat.ref.current.innerText = Math.floor(obj.val) + stat.suffix;
            }
          }
        });
      });

      // 2. Scanning Line Animation
      gsap.to(".scanning-line", {
        y: 480, // Increased to cover full height
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "linear"
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full min-h-screen bg-[#020408] py-24 text-white overflow-visible block"
    >
      {/* 1. LAYERED BACKGROUNDS (Z-0) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[-5%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-blue-900/10 blur-[140px] rounded-full" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* 2. HEADER AREA */}
        <div className="flex flex-col items-start gap-4 mb-20 text-left">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <span className="h-[px] w-12 bg-blue-600" />
            <span className="text-blue-500 text-[10px] font-black uppercase tracking-[0.6em]">System Audit</span>
          </motion.div>
          <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-[0.8] mb-4">
            Results <br/> 
            <span className="text-transparent" style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.15)" }}>In Action</span>
          </h2>
          <p className="text-zinc-500 max-w-lg text-sm md:text-base font-medium leading-relaxed">
            High-Velocity scale achieved through proprietary tracking nodes delivering optimized conversion paths across Tier-1 markets.
          </p>
        </div>

        {/* 3. TOP STATS STRIP */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 mb-32 border-b border-white/5 pb-20">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-start group">
              <span ref={stat.ref} className="text-6xl md:text-8xl font-black tracking-tighter mb-2 group-hover:text-blue-600 transition-colors duration-500">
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
          
          {/* THE "HIGH-VELOCITY SCALE" RECTANGLE (FIXED) */}
          <div className="lg:col-span-8 bg-[#07090e] border border-white/10 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden min-h-[520px] flex flex-col justify-between shadow-2xl">
            
            {/* Visual Design Elements */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            <div className="scanning-line absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_15px_#3b82f6] z-20" />

            {/* Rectangle Header */}
            <div className="relative z-30 flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-blue-600/10 rounded-2xl border border-blue-600/20">
                    <FiTrendingUp className="text-blue-500 text-2xl" />
                </div>
                <div>
                    <h3 className="text-3xl font-black uppercase tracking-tighter italic">High-Velocity Scale</h3>
                    <p className="text-blue-500 text-[10px] font-black uppercase tracking-widest mt-1">Live Node: 099-ALPHA</p>
                </div>
              </div>
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-[#07090e] bg-zinc-800 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i+12}`} alt="user" />
                    </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-[#07090e] bg-blue-600 flex items-center justify-center text-[10px] font-bold">+12</div>
              </div>
            </div>

            {/* THE ANALYTICS BARS (FIXED VISIBILITY) */}
            <div className="relative z-30 h-64 flex items-end gap-2 md:gap-4 w-full">
              {[40, 65, 50, 85, 70, 100, 90, 115, 95, 130, 110, 140].map((h, i) => (
                <div key={i} className="flex-1 h-full flex flex-col justify-end group relative">
                  <motion.div 
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(h / 140) * 100}%` }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: i * 0.05, duration: 1, ease: "circOut" }}
                    className="w-full bg-gradient-to-t from-blue-600 via-blue-500/40 to-transparent rounded-t-lg group-hover:from-blue-400 transition-all cursor-crosshair shadow-[0_0_20px_rgba(59,130,246,0.1)]"
                  />
                  {/* Floating tooltip */}
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[9px] font-black px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                    +{h}%
                  </div>
                </div>
              ))}
            </div>

            {/* Rectangle Bottom Metrics */}
            <div className="relative z-30 mt-10 pt-8 border-t border-white/5 flex flex-wrap gap-8">
                <MiniMetric icon={<FiGlobe />} label="Global Reach" val="99.9%" />
                <MiniMetric icon={<FiActivity />} label="Uptime" val="2ms" />
                <MiniMetric icon={<FiZap />} label="Scaling" val="Automatic" />
            </div>
          </div>

          {/* 5. SIDE CARDS */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-blue-600 p-10 rounded-[2.5rem] flex-1 flex flex-col justify-between group relative overflow-hidden shadow-2xl">
                <FiTarget className="text-black/10 text-9xl absolute -right-6 -top-6 rotate-12 group-hover:rotate-45 transition-transform duration-700" />
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-black/50">Emerging Markets</p>
                <div>
                    <p className="text-7xl font-black tracking-tighter text-black leading-none">+4.0K%</p>
                    <p className="text-[11px] font-black text-black/80 uppercase tracking-tighter italic mt-2">Conversion Value Lift</p>
                </div>
            </div>

            <div className="bg-white/[0.02] border border-white/10 p-10 rounded-[2.5rem] flex-1 flex flex-col justify-center">
                <div className="flex justify-between items-center mb-6">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">Sync Status</p>
                    <div className="px-2 py-1 bg-green-500/10 text-green-500 text-[8px] font-black rounded-md uppercase tracking-widest border border-green-500/20">Active</div>
                </div>
                <h4 className="text-2xl font-black uppercase tracking-tighter italic leading-none mb-6">Unified <br/>Arbitrage Node</h4>
                <div className="space-y-4">
                    <ProgressBar label="Attribution" width="94%" color="bg-blue-600" />
                    <ProgressBar label="Network Efficiency" width="82%" color="bg-blue-400" />
                </div>
            </div>
          </div>
        </div>

        {/* 6. TABLE AUDIT LOG */}
        <div className="mt-8 bg-white/[0.01] border border-white/5 rounded-[3rem] p-6 md:p-12 overflow-x-auto">
             <div className="flex items-center gap-4 mb-10">
                <FiSearch className="text-blue-500 text-xl" />
                <h3 className="text-xl font-black uppercase tracking-tighter italic">Granular Attribution Log</h3>
             </div>
             <table className="w-full min-w-[800px] text-left border-separate border-spacing-y-4">
                <thead>
                    <tr className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">
                        <th className="px-6 pb-2">Media Spend</th>
                        <th className="px-6 pb-2">Purchases</th>
                        <th className="px-6 pb-2">Total Value</th>
                        <th className="px-6 pb-2">ROAS Efficiency</th>
                    </tr>
                </thead>
                <tbody>
                    {[
                        { s: "75,943.89", p: "295", v: "547,166.90", r: "7.20" },
                        { s: "97,483.20", p: "421", v: "750,999.00", r: "7.70" },
                        { s: "20,523.85", p: "105", v: "189,590.00", r: "9.24" },
                    ].map((row, i) => (
                        <tr key={i} className="group hover:bg-white/[0.02] transition-colors">
                            <td className="px-6 py-8 bg-white/[0.02] rounded-l-3xl border-y border-l border-white/5 font-mono text-zinc-500">EGP {row.s}</td>
                            <td className="px-6 py-8 bg-white/[0.02] border-y border-white/5 font-black text-2xl tracking-tighter">{row.p}</td>
                            <td className="px-6 py-8 bg-white/[0.02] border-y border-white/5 font-black text-blue-500 text-xl tracking-tighter">EGP {row.v}</td>
                            <td className="px-6 py-8 bg-white/[0.02] rounded-r-3xl border-y border-r border-white/5">
                                <span className="px-5 py-2.5 bg-blue-600/10 border border-blue-600/30 text-blue-500 rounded-xl font-black text-xs uppercase tracking-[0.2em]">{row.r}x ROAS</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
             </table>
        </div>
      </div>
    </section>
  );
};

/* --- SUB-COMPONENTS --- */

const MiniMetric = ({ icon, label, val }) => (
    <div className="flex items-center gap-4">
        <div className="text-blue-500 text-xl">{icon}</div>
        <div>
            <p className="text-[9px] font-black uppercase tracking-widest text-zinc-600 leading-none mb-1.5">{label}</p>
            <p className="text-sm font-bold uppercase tracking-tight leading-none">{val}</p>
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
                transition={{ duration: 1.5, ease: "expoOut" }}
                className={`h-full ${color}`} 
            />
        </div>
    </div>
);

export default Results;