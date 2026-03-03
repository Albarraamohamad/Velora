import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowUpRight, FiStar } from "react-icons/fi";
import { SiMeta, SiTiktok, SiGoogleads } from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

export const PerformanceMetrics = () => {
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);
  const progressRef = useRef(null);
  
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // 1. High-Performance Infinite Scroll
      const loop = scrollRef.current;
      
      // Calculate half width for seamless reset
      const totalWidth = loop.offsetWidth;
      
      gsap.to(loop, {
        x: `-=50%`, // Use x instead of xPercent for better sub-pixel rendering
        duration: 30, // Slower is often smoother on mobile
        ease: "none",
        repeat: -1,
        force3D: true, // Forces GPU layer
      });

      // 2. Optimized Progress Bar Animation (GSAP is lighter than Framer for this)
      gsap.fromTo(progressRef.current, 
        { width: "0%" },
        { 
          width: "92%", 
          duration: 2, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: progressRef.current,
            start: "top 90%",
          }
        }
      );

      // 3. Staggered Entrance for Cards
      gsap.from(".perf-card", {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".grid-container",
          start: "top 85%",
        }
      });
    }, sectionRef);
    
    return () => ctx.revert();
  }, []);

  const niches = ["Real Estate", "Clinics", "E-Commerce", "DropShipping", "Branding", "SaaS"];

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full bg-[#020408] pt-20 pb-0 text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* SECTION HEADER */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[2px] w-10 bg-blue-600" />
            <span className="text-blue-500 text-[11px] font-black uppercase tracking-[0.5em]">Network Stats</span>
          </div>
          <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85]">
            Market <br/> 
            <span className="text-transparent" style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.15)" }}>
              Dominance
            </span>
          </h2>
        </div>

        {/* BENTO GRID */}
        <div className="grid-container grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
          <div className="perf-card"><PlatformCard icon={<SiMeta className="text-[#0668E1]" />} name="Meta ADS" /></div>
          <div className="perf-card"><PlatformCard icon={<SiTiktok className="text-white" />} name="TikTok ADS" /></div>
          <div className="perf-card"><PlatformCard icon={<SiGoogleads className="text-[#FBBC04]" />} name="Google ADS" /></div>
          
          {/* LARGE FEATURE CARD */}
          <div className="perf-card md:col-span-2 bg-white/[0.03] border border-white/10 p-7 md:p-12 rounded-[2.5rem] flex flex-col justify-between group min-h-[300px] transform-gpu">
            <div className="flex justify-between items-start">
              <div className="max-w-xs">
                <p className="text-3xl font-black uppercase tracking-tighter mb-4 italic">Audience Intel</p>
                <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                  We leverage proprietary neural networks to identify high-intent traffic nodes before the competition.
                </p>
              </div>
              <div className="p-5 bg-blue-600 rounded-full group-hover:bg-white group-hover:text-blue-600 transition-all duration-500">
                <FiArrowUpRight size={28} />
              </div>
            </div>

            <div className="mt-10 space-y-4">
                <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                    <div ref={progressRef} className="h-full bg-blue-600 will-change-[width]" />
                </div>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-zinc-600">
                    <span>Algorithm Depth</span>
                    <span className="text-blue-500">92% Precision</span>
                </div>
            </div>
          </div>
          
          {/* ACCENT STRATEGY CARD */}
          <div className="perf-card bg-blue-600 p-8 rounded-[2.5rem] flex flex-col justify-between text-black relative overflow-hidden group transform-gpu">
             <div className="relative z-10">
                <p className="font-black uppercase text-[10px] tracking-[0.3em] mb-6 text-black/60">Strategy</p>
                <p className="text-4xl font-black leading-none tracking-tighter italic">CROSS<br/>CHANNEL</p>
             </div>
             {/* Optimization: Simplified icon rotation */}
             <FiStar className="absolute -bottom-6 -right-6 size-40 text-black/10 group-hover:rotate-45 transition-transform duration-700" />
          </div>
        </div>
      </div>

      {/* INFINITE SCROLL - Hardware Accelerated */}
      <div className="relative border-y border-white/5 py-16 bg-white/[0.01] -rotate-1 scale-[1.05] transform-gpu">
        <div className="flex whitespace-nowrap overflow-hidden">
          <div 
            ref={scrollRef} 
            className="flex gap-20 items-center will-change-transform"
          >
            {/* Duplicating niches only twice and using better repeat logic for performance */}
            {[...niches, ...niches].map((niche, i) => (
              <div key={i} className="flex items-center gap-14">
                <span className="text-7xl md:text-9xl font-black uppercase tracking-tighter text-white/5 hover:text-blue-600 transition-colors duration-500 cursor-default select-none">
                  {niche}
                </span>
                <FiStar className="text-blue-600 text-5xl md:text-7xl fill-blue-600/20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const PlatformCard = ({ icon, name }) => (
  <div className="bg-white/[0.03] border border-white/5 p-7 rounded-[2rem] flex items-center justify-between hover:bg-white/[0.05] hover:border-blue-500/30 transition-all group cursor-pointer transform-gpu">
    <div className="flex items-center gap-5">
        <div className="text-3xl filter grayscale group-hover:grayscale-0 transition-all duration-300">{icon}</div>
        <span className="font-black text-xs uppercase tracking-widest">{name}</span>
    </div>
    <FiArrowUpRight className="text-zinc-800 group-hover:text-blue-500 transition-colors" />
  </div>
);